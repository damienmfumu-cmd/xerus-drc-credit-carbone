const { Client, PrivateKey, AccountId, TopicCreateTransaction, TopicMessageSubmitTransaction } = require('@hashgraph/sdk');

class HederaService {
    constructor() {
        this.client = Client.forTestnet();
        this.client.setOperator(AccountId.fromString('0.0.12345'), PrivateKey.fromString('your-private-key'));
        this.topicId = null;
    }
    
    async createTopic() {
        const tx = await new TopicCreateTransaction().execute(this.client);
        const receipt = await tx.getReceipt(this.client);
        this.topicId = receipt.topicId;
        console.log('✅ Topic Hedera créé:', this.topicId.toString());
        return this.topicId;
    }
    
    async submitMessage(message) {
        if (!this.topicId) await this.createTopic();
        const tx = await new TopicMessageSubmitTransaction()
            .setTopicId(this.topicId)
            .setMessage(JSON.stringify(message))
            .execute(this.client);
        const receipt = await tx.getReceipt(this.client);
        return { status: receipt.status.toString(), timestamp: Date.now() };
    }
    
    async certifyCarbonCredit(creditData) {
        return await this.submitMessage({
            type: 'CARBON_CREDIT_CERTIFICATION',
            ...creditData,
            certifiedAt: new Date().toISOString(),
            authority: 'ARMCA - RDC'
        });
    }
}

module.exports = new HederaService();
