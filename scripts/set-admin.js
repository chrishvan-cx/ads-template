const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function setAdminRole() {
  try {
    // Get first user and make them admin
    const users = await prisma.user.findMany({
      take: 1,
      orderBy: { createdAt: 'asc' }
    })

    if (users.length === 0) {
      console.log('No users found in database')
      return
    }

    const user = users[0]
    
    if (user.role === 'ADMIN') {
      console.log(`User ${user.email} is already an admin`)
    } else {
      await prisma.user.update({
        where: { id: user.id },
        data: { 
          role: 'ADMIN',
          status: 'ACTIVE'
        }
      })
      console.log(`Successfully set ${user.email} as admin`)
    }
  } catch (error) {
    console.error('Error:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// If you want to set a specific user as admin by email, you can modify this:
async function setSpecificUserAsAdmin(email) {
  try {
    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      console.log(`User with email ${email} not found`)
      return
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { 
        role: 'ADMIN',
        status: 'ACTIVE'
      }
    })
    console.log(`Successfully set ${user.email} as admin`)
  } catch (error) {
    console.error('Error:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// Run the function
const userEmail = process.argv[2]
if (userEmail) {
  setSpecificUserAsAdmin(userEmail)
} else {
  setAdminRole()
}