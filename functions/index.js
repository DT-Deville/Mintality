const functions = require("firebase-functions");
const admin = require("firebase-admin");
const { Configuration, OpenAIApi } = require("openai");

admin.initializeApp();

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

/**
 * AI Financial Coach - Weekly Insight Generator
 * Triggers weekly to analyze user's spending and provide insight.
 */
exports.generateWeeklyInsight = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be logged in.');
    }
    
    const uid = context.auth.uid;
    const db = admin.firestore();
    
    // 1. Fetch user's transactions for the week
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);
    
    const transactionsSnap = await db.collection("users").doc(uid)
      .collection("transactions")
      .where("date", ">=", lastWeek)
      .get();
      
    let totalExpense = 0;
    let categories = {};
    
    transactionsSnap.forEach(doc => {
        const tx = doc.data();
        if(tx.type === "expense") {
            totalExpense += tx.amount;
            categories[tx.category] = (categories[tx.category] || 0) + tx.amount;
        }
    });
    
    // 2. Format prompt for OpenAI
    const prompt = `Analyze this weekly spending and act as a strict but encouraging financial coach:
Total Expense: ₱${totalExpense}
Categories breakdown: ${JSON.stringify(categories)}
Identify any dangerous spending patterns. Keep it under 50 words.`;

    // 3. Call OpenAI API
    try {
        const response = await openai.createChatCompletion({
            model: "gpt-4",
            messages: [{ role: "user", content: prompt }]
        });
        
        const insight = response.data.choices[0].message.content;
        
        // Save back to user's dash
        await db.collection("users").doc(uid).set({
            latestInsight: insight,
            insightDate: admin.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
        
        return { success: true, insight: insight };
        
    } catch (error) {
        console.error("OpenAI Error:", error);
        throw new functions.https.HttpsError('internal', 'AI Coach failed to generate insight.');
    }
});
