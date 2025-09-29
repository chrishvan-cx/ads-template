import { PrismaClient, UserRole, PostType, AdPosition } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 12);

  const adminUser = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      name: "Admin User",
      password: hashedPassword,
      role: UserRole.ADMIN,
    },
  });

  console.log("✅ Admin user created");

  // Create sample regular user
  const userPassword = await bcrypt.hash("user123", 12);

  const regularUser = await prisma.user.upsert({
    where: { email: "user@example.com" },
    update: {},
    create: {
      email: "user@example.com",
      name: "Regular User",
      password: userPassword,
      role: UserRole.USER,
    },
  });

  console.log("✅ Regular user created");

  // Create sample ads
  const topAd = await prisma.ad.create({
    data: {
      title: "Top Banner Ad",
      imageUrl:
        "https://placehold.co/1200x100/007bff/ffffff?text=Top+Banner+Ad",
      linkUrl: "https://example.com",
      position: AdPosition.TOP,
      active: true,
    },
  });

  const leftAd = await prisma.ad.create({
    data: {
      title: "Left Sidebar Ad",
      imageUrl:
        "https://placehold.co/300x600/28a745/ffffff?text=Left+Sidebar+Ad",
      linkUrl: "https://example.com",
      position: AdPosition.LEFT,
      active: true,
    },
  });

  const rightAd = await prisma.ad.create({
    data: {
      title: "Right Sidebar Ad",
      imageUrl:
        "https://placehold.co/300x600/dc3545/ffffff?text=Right+Sidebar+Ad",
      linkUrl: "https://example.com",
      position: AdPosition.RIGHT,
      active: true,
    },
  });

  console.log("✅ Sample ads created");

  // Create sample categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'gaming' },
      update: {},
      create: {
        name: 'Gaming',
        slug: 'gaming',
        description: 'Latest gaming news, reviews, and guides for all platforms'
      }
    }),
    prisma.category.upsert({
      where: { slug: 'technology' },
      update: {},
      create: {
        name: 'Technology',
        slug: 'technology',
        description: 'Tech trends, gadget reviews, and industry insights'
      }
    }),
    prisma.category.upsert({
      where: { slug: 'web-development' },
      update: {},
      create: {
        name: 'Web Development',
        slug: 'web-development',
        description: 'Tutorials, best practices, and tools for modern web development'
      }
    }),
    prisma.category.upsert({
      where: { slug: 'marketing' },
      update: {},
      create: {
        name: 'Marketing',
        slug: 'marketing',
        description: 'Digital marketing strategies, tips, and success stories'
      }
    }),
    prisma.category.upsert({
      where: { slug: 'design' },
      update: {},
      create: {
        name: 'Design',
        slug: 'design',
        description: 'UI/UX design, graphics, and creative inspiration'
      }
    }),
  ]);

  console.log("✅ Sample categories created");

  // Create sample VIP posts
  const vipPost1 = await prisma.post.create({
    data: {
      title: "Welcome to Our VIP Content Section",
      content: `
        <h2>Premium Content</h2>
        <p>This is a VIP post with exclusive content. VIP posts appear at the top of the homepage and get priority visibility.</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <ul>
          <li>Exclusive insights</li>
          <li>Premium quality content</li>
          <li>Early access to features</li>
        </ul>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      `,
      type: PostType.VIP,
      authorId: adminUser.id,
      categoryId: categories[1].id, // Technology
    },
  });

  const vipPost2 = await prisma.post.create({
    data: {
      title: "Advanced Marketing Strategies - VIP Only",
      content: `
        <h2>Marketing Mastery</h2>
        <p>Learn the advanced marketing strategies that industry leaders use to dominate their markets.</p>
        <h3>Key Strategies:</h3>
        <ol>
          <li><strong>Data-Driven Decision Making</strong> - Use analytics to guide your campaigns</li>
          <li><strong>Multi-Channel Integration</strong> - Coordinate across all platforms</li>
          <li><strong>Customer Journey Optimization</strong> - Map and improve every touchpoint</li>
        </ol>
        <p>These strategies have been tested by Fortune 500 companies and proven to increase ROI by up to 300%.</p>
      `,
      type: PostType.VIP,
      authorId: adminUser.id,
      categoryId: categories[3].id, // Marketing
    },
  });

  // Create sample normal posts
  const normalPost1 = await prisma.post.create({
    data: {
      title: "Getting Started with Web Development",
      content: `
        <h2>Your Journey Begins Here</h2>
        <p>Web development is an exciting field with endless possibilities. Whether you're just starting out or looking to advance your skills, this guide will help you on your journey.</p>
        <h3>Essential Technologies:</h3>
        <ul>
          <li>HTML - The structure of web pages</li>
          <li>CSS - Styling and layout</li>
          <li>JavaScript - Interactive functionality</li>
          <li>React - Modern UI development</li>
        </ul>
        <p>Start with the basics and gradually build up your skills. Practice regularly and don't be afraid to experiment with new technologies.</p>
      `,
      type: PostType.NORMAL,
      authorId: regularUser.id,
      categoryId: categories[2].id, // Web Development
    },
  });

  const normalPost2 = await prisma.post.create({
    data: {
      title: "Best Practices for Database Design",
      content: `
        <h2>Building Robust Database Systems</h2>
        <p>Good database design is crucial for application performance and maintainability. Here are some key principles to follow:</p>
        <h3>Design Principles:</h3>
        <ol>
          <li><strong>Normalization</strong> - Reduce data redundancy</li>
          <li><strong>Indexing</strong> - Improve query performance</li>
          <li><strong>Relationships</strong> - Define clear data connections</li>
          <li><strong>Constraints</strong> - Maintain data integrity</li>
        </ol>
        <p>Remember to always think about scalability and performance from the beginning of your design process.</p>
      `,
      type: PostType.NORMAL,
      authorId: regularUser.id,
      categoryId: categories[1].id, // Technology
    },
  });

  const normalPost3 = await prisma.post.create({
    data: {
      title: "Introduction to React Hooks",
      content: `
        <h2>Modern React Development</h2>
        <p>React Hooks have revolutionized how we write React components. They allow you to use state and other React features in functional components.</p>
        <h3>Most Common Hooks:</h3>
        <ul>
          <li><code>useState</code> - Manage component state</li>
          <li><code>useEffect</code> - Handle side effects</li>
          <li><code>useContext</code> - Access context values</li>
          <li><code>useCallback</code> - Memoize functions</li>
          <li><code>useMemo</code> - Memoize expensive calculations</li>
        </ul>
        <p>Hooks make your code more readable and reusable. Start by mastering useState and useEffect, then explore the others.</p>
      `,
      type: PostType.NORMAL,
      authorId: adminUser.id,
      categoryId: categories[2].id, // Web Development
    },
  });

  const normalPost4 = await prisma.post.create({
    data: {
      title: "CSS Grid vs Flexbox: When to Use Which",
      content: `
        <h2>Layout Technologies Compared</h2>
        <p>CSS Grid and Flexbox are both powerful layout tools, but they serve different purposes and excel in different scenarios.</p>
        <h3>Use Flexbox When:</h3>
        <ul>
          <li>Creating one-dimensional layouts (rows or columns)</li>
          <li>Aligning items within a container</li>
          <li>Distributing space between items</li>
          <li>Building navigation bars or simple card layouts</li>
        </ul>
        <h3>Use CSS Grid When:</h3>
        <ul>
          <li>Creating two-dimensional layouts</li>
          <li>Building complex page layouts</li>
          <li>Positioning items precisely</li>
          <li>Creating responsive designs with grid areas</li>
        </ul>
        <p>Often, you'll use both technologies together in the same project for different purposes.</p>
      `,
      type: PostType.NORMAL,
      authorId: regularUser.id,
      categoryId: categories[4].id, // Design
    },
  });

  // Add some posts to Gaming category
  const gamingPost = await prisma.post.create({
    data: {
      title: "Top 10 Indie Games of 2024",
      content: `
        <h2>The Best Independent Games This Year</h2>
        <p>2024 has been an incredible year for indie games, with developers pushing boundaries and creating unique experiences.</p>
        <h3>Our Top Picks:</h3>
        <ol>
          <li><strong>Pizza Tower</strong> - A frantic platformer with incredible animation</li>
          <li><strong>Cocoon</strong> - A beautiful puzzle adventure</li>
          <li><strong>Sea of Stars</strong> - A nostalgic RPG with modern twists</li>
          <li><strong>Blasphemous 2</strong> - Dark and challenging metroidvania</li>
        </ol>
        <p>These games showcase the creativity and innovation that indie developers bring to the gaming industry.</p>
      `,
      type: PostType.NORMAL,
      authorId: adminUser.id,
      categoryId: categories[0].id, // Gaming
    },
  });

  console.log("✅ Sample posts created");
  console.log("🎉 Seeding completed successfully!");
  console.log("\nTest Credentials:");
  console.log("Admin: admin@example.com / admin123");
  console.log("User: user@example.com / user123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
