// Mock data constants for development

export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
}

// Mock Users
export const mockUsers = [
  {
    id: "admin-1",
    name: "Admin User",
    email: "admin@example.com",
    role: UserRole.ADMIN,
    password: "admin123", // In real app, this would be hashed
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "user-1",
    name: "Regular User",
    email: "user@example.com",
    role: UserRole.USER,
    password: "user123", // In real app, this would be hashed
    createdAt: new Date("2024-01-02"),
    updatedAt: new Date("2024-01-02"),
  },
  {
    id: "user-2",
    name: "John Doe",
    email: "john@example.com",
    role: UserRole.USER,
    password: "user123",
    createdAt: new Date("2024-01-03"),
    updatedAt: new Date("2024-01-03"),
  },
];

// Mock Ads
export const mockAds = [
  {
    id: "ad-1",
    title: "Top Banner Ad",
    imageUrl: "https://placehold.co/1200x100/007bff/ffffff?text=Top+Banner+Ad",
    linkUrl: "https://example.com",
    position: "TOP" as const,
    active: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "ad-2",
    title: "Left Sidebar Ad",
    imageUrl: "https://placehold.co/300x600/28a745/ffffff?text=Left+Sidebar+Ad",
    linkUrl: "https://example.com/left",
    position: "LEFT" as const,
    active: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "ad-3",
    title: "Right Sidebar Ad",
    imageUrl:
      "https://placehold.co/300x600/dc3545/ffffff?text=Right+Sidebar+Ad",
    linkUrl: "https://example.com/right",
    position: "RIGHT" as const,
    active: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "ad-4",
    title: "Secondary Top Banner",
    imageUrl:
      "https://placehold.co/1200x100/ffc107/000000?text=Secondary+Banner",
    linkUrl: "https://example.com/secondary",
    position: "TOP" as const,
    active: false,
    createdAt: new Date("2024-01-02"),
    updatedAt: new Date("2024-01-02"),
  },
];

// Mock Posts
export const mockPosts = [
  {
    id: "post-1",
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
    type: "VIP" as const,
    authorId: "admin-1",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "post-2",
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
    type: "VIP" as const,
    authorId: "admin-1",
    createdAt: new Date("2024-01-02"),
    updatedAt: new Date("2024-01-02"),
  },
  {
    id: "post-3",
    title: "Exclusive VIP Interview with Industry Leader",
    content: `
      <h2>Behind the Scenes</h2>
      <p>Get exclusive access to our interview with Jane Smith, CEO of TechCorp, as she shares her insights on building a billion-dollar company.</p>
      <h3>Key Takeaways:</h3>
      <ul>
        <li>The importance of company culture</li>
        <li>Scaling challenges and solutions</li>
        <li>Future of the tech industry</li>
        <li>Advice for aspiring entrepreneurs</li>
      </ul>
      <p>This content is available exclusively to our VIP members.</p>
    `,
    type: "VIP" as const,
    authorId: "admin-1",
    createdAt: new Date("2024-01-03"),
    updatedAt: new Date("2024-01-03"),
  },
  {
    id: "post-4",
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
    type: "NORMAL" as const,
    authorId: "user-1",
    createdAt: new Date("2024-01-04"),
    updatedAt: new Date("2024-01-04"),
  },
  {
    id: "post-5",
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
    type: "NORMAL" as const,
    authorId: "user-1",
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-01-05"),
  },
  {
    id: "post-6",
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
    type: "NORMAL" as const,
    authorId: "admin-1",
    createdAt: new Date("2024-01-06"),
    updatedAt: new Date("2024-01-06"),
  },
  {
    id: "post-7",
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
    type: "NORMAL" as const,
    authorId: "user-2",
    createdAt: new Date("2024-01-07"),
    updatedAt: new Date("2024-01-07"),
  },
  {
    id: "post-8",
    title: "Understanding JavaScript Closures",
    content: `
      <h2>Mastering JavaScript Fundamentals</h2>
      <p>Closures are one of the most important concepts in JavaScript, yet they can be confusing for beginners. Let's break them down.</p>
      <h3>What is a Closure?</h3>
      <p>A closure is created when a function is defined inside another function, giving the inner function access to the outer function's variables.</p>
      <h3>Common Use Cases:</h3>
      <ul>
        <li>Data privacy and encapsulation</li>
        <li>Function factories</li>
        <li>Callback functions</li>
        <li>Module pattern implementation</li>
      </ul>
      <p>Understanding closures will make you a better JavaScript developer and help you write more efficient code.</p>
    `,
    type: "NORMAL" as const,
    authorId: "user-1",
    createdAt: new Date("2024-01-08"),
    updatedAt: new Date("2024-01-08"),
  },
];

// Helper functions to get data
export const getVipPosts = () =>
  mockPosts.filter((post) => post.type === "VIP");
export const getNormalPosts = () =>
  mockPosts.filter((post) => post.type === "NORMAL");
export const getActiveAds = () => mockAds.filter((ad) => ad.active);
export const getAdsByPosition = (position: "TOP" | "LEFT" | "RIGHT") =>
  mockAds.filter((ad) => ad.position === position && ad.active);

export const getUserById = (id: string) =>
  mockUsers.find((user) => user.id === id);
export const getPostById = (id: string) =>
  mockPosts.find((post) => post.id === id);
export const getAdById = (id: string) => mockAds.find((ad) => ad.id === id);

export const getUserByEmail = (email: string) =>
  mockUsers.find((user) => user.email === email);

// Get posts with author information
export const getPostsWithAuthor = () =>
  mockPosts.map((post) => ({
    ...post,
    author: getUserById(post.authorId),
  }));

export const getVipPostsWithAuthor = () =>
  getVipPosts().map((post) => ({
    ...post,
    author: getUserById(post.authorId),
  }));

export const getNormalPostsWithAuthor = () =>
  getNormalPosts().map((post) => ({
    ...post,
    author: getUserById(post.authorId),
  }));
