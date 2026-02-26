import { promises as fs } from 'fs';
import path from 'path';

const DB_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DB_DIR, 'local-db.json');

/**
 * Ensures the localized mock Cosmos DB structure exists.
 */
async function ensureLocalDb() {
    try {
        await fs.access(DB_DIR);
    } catch {
        await fs.mkdir(DB_DIR, { recursive: true });
    }

    try {
        await fs.access(DB_FILE);
    } catch {
        await fs.writeFile(DB_FILE, JSON.stringify({ documents: [] }, null, 2));
    }
}

/**
 * Local persistence layer for database operations
 */
export async function saveDocumentToCosmos(collectionName: string, document: any) {
    const newDoc = {
        id: `doc_${Date.now()}_${Math.random().toString(36).substring(7)}`,
        collection: collectionName,
        createdAt: new Date().toISOString(),
        ...document
    };

    // Local storage
    await ensureLocalDb();
    const dbData = await fs.readFile(DB_FILE, 'utf-8');
    const data = JSON.parse(dbData);
    data.documents.push(newDoc);
    await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
    console.log(`[Local DB] Saved document to ${collectionName} with ID: ${newDoc.id}`);

    return newDoc;
}

/**
 * Local retrieval layer for database operations
 */
export async function getDocumentsFromCosmos(collectionName: string) {
    // Local storage
    await ensureLocalDb();
    const dbData = await fs.readFile(DB_FILE, 'utf-8');
    const data = JSON.parse(dbData);
    console.log(`[Local DB] Retrieved documents from ${collectionName}`);
    return data.documents.filter((doc: any) => doc.collection === collectionName);
}