import fs from 'fs/promises';
import path from 'path';
import { User } from '../../constants/types';

const USERS_FILE_PATH = path.join(__dirname, '../../../database/users.json');

export const getDbUsers = async (): Promise<User[]> => {
    try {
        const data = await fs.readFile(USERS_FILE_PATH, 'utf-8');
        return JSON.parse(data) as User[];
    } catch (error) {
        return [];
    }
};

export const saveDbUsers = async (users: User[]): Promise<void> => {
    await fs.writeFile(USERS_FILE_PATH, JSON.stringify(users, null, 2), 'utf-8');
};