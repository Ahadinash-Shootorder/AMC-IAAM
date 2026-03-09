import { PrismaClient } from '@prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import * as fs from 'fs'
import * as path from 'path'

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
    console.log('Start seeding...')

    const dataDirPath = path.join(process.cwd(), 'data')

    // 1. Seed GeneralSettings
    console.log('Seeding settings.json...')
    const settingsPath = path.join(dataDirPath, 'settings.json')
    if (fs.existsSync(settingsPath)) {
        const settingsData = JSON.parse(fs.readFileSync(settingsPath, 'utf-8'))
        
        for (const [key, value] of Object.entries(settingsData)) {
            const strValue = typeof value === 'string' ? value : JSON.stringify(value)
            await prisma.generalSettings.upsert({
                where: { key: key },
                update: { value: strValue },
                create: { key: key, value: strValue }
            })
        }
    }

    // 2. Seed Menu
    console.log('Seeding menu.json...')
    const menuPath = path.join(dataDirPath, 'menu.json')
    if (fs.existsSync(menuPath)) {
        const menuData = JSON.parse(fs.readFileSync(menuPath, 'utf-8'))

        // Clear existing menu to prevent duplicates initially
        await prisma.menu.deleteMany({})

        for (const item of menuData) {
            await prisma.menu.create({
                data: {
                    label: item.label,
                    url: item.url,
                    order: item.order,
                    isActive: item.isActive ?? true
                }
            })
        }
    }

    // 3. Seed Page & Sections (from sections.json)
    console.log('Seeding sections.json to home page...')
    const sectionsPath = path.join(dataDirPath, 'sections.json')
    if (fs.existsSync(sectionsPath)) {
        const sectionsData = JSON.parse(fs.readFileSync(sectionsPath, 'utf-8'))

        // Upsert the 'Home' page
        const homePage = await prisma.page.upsert({
            where: { slug: 'home' },
            create: {
                name: 'Home',
                slug: 'home',
                isActive: true
            },
            update: {}
        })

        // Clear existing sections for home page to repopulate cleanly
        await prisma.section.deleteMany({
            where: { pageId: homePage.id }
        })

        for (const section of sectionsData) {
            await prisma.section.create({
                data: {
                    pageId: homePage.id,
                    sectionType: section.sectionType,
                    order: section.order,
                    content: section.content ?? {},
                    isActive: section.isActive ?? true
                }
            })
        }
    }

    console.log('Seeding finished.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
        await pool.end()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        await pool.end()
        process.exit(1)
    })
