import { db } from "../configs/firebase.js";

export const getConversations = async (req, res) => {
  const { phoneFrom, phoneTo } = req.body;

  const participants = [phoneFrom, phoneTo].sort();
  const docId = participants.join("_");

  try {
    const currentDoc = await db.collection("conversations").doc(docId);
    const snapshot = await currentDoc.get();
    if (snapshot.exists) {
      const conversationData = snapshot.data();

      const messages = conversationData.messages;

      return res.json({
        success: true,
        message: "Conversations found",
        messages,
      });
    } else {
      const newConversationData = {
        participants: participants,
        createdAt: new Date(),
        messages: [],
      };

      await currentDoc.set(newConversationData);

      return res.json({
        success: true,
        message: "Conversations not found",
        messages: newConversationData,
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateConversations = async (req, res) => {
  const { currentDocId, messages } = req.body;

  try {
    await db.collection("conversations").doc(currentDocId).update({
      messages,
    });

    res.json({ success: true, message: "chat history update successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getUser = async (req, res) => {
  try {
    const snapshot = await db.collection("users").get();
    const user = snapshot.docs.map((doc) => doc.data());

    const newUser = user.map((user) => {
      return { name: user.name, phone: user.phone, role: user.role };
    });

    res.json({ success: true, user: newUser });
  } catch (error) {
    res.status(500).send(error);
  }
};
