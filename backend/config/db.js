import mongoose  from "mongoose";
import dns from "node:dns";

export const connectDB = async () => {
    try {
        // DNS configuration
        const dnsServers = process.env.DNS_SERVERS
            ?.split(",")
            .map((server) => server.trim())
            .filter(Boolean);

        if (dnsServers?.length) {
            dns.setServers(dnsServers);
        }

        // Connect to MongoDB
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongdDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`MongoDB connection failed: ${error.message}`);
        // Mongoose's top-level message can hide the underlying DNS/TLS/socket error.
        for (const server of error.reason?.servers?.values?.() ?? []) {
            const cause = server.error;
            console.error(`  ${server.address}: ${cause?.code ?? cause?.message ?? server.type}`);
        }
        // process.exit(1) tells Node.js to stop the program immediately and report that it ended with an error.
        process.exit(1); // process code 1 code means exit with failure, 0 means success
    }
}
