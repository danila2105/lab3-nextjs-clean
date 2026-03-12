import fs from 'fs'
import path from 'path'

export default function handler(req, res) {
    try {
        const animalsPath = path.join(process.cwd(), 'public', 'animals.json')
        const shopsPath = path.join(process.cwd(), 'public', 'shops.json')
        const usersPath = path.join(process.cwd(), 'public', 'users.json')

        const animals = JSON.parse(fs.readFileSync(animalsPath, 'utf8'))
        const shops = JSON.parse(fs.readFileSync(shopsPath, 'utf8'))
        const users = JSON.parse(fs.readFileSync(usersPath, 'utf8'))

        res.status(200).json({
            animals: animals.length,
            shops: shops.length,
            users: users.length,
        })
    } catch (error) {
        res.status(500).json({
            animals: 0,
            shops: 0,
            users: 0,
            error: 'Ошибка чтения JSON-файлов',
        })
    }
}