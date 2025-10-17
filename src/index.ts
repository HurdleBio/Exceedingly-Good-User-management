interface User {
  id: number;
  name: string;
  email: string;
}

class UserService {
  private users: User[] = [];

  addUser(user: Omit<User, 'id'>): User {
    const newUser: User = {
      id: this.users.length + 1,
      ...user
    };
    this.users.push(newUser);
    return newUser;
  }

  getUsers(): User[] {
    return this.users;
  }

  getUserById(id: number): User | undefined {
    return this.users.find(user => user.id === id);
  }
}

function main(): void {
  console.log('🚀 Starting Node.js TypeScript app...');
  
  const userService = new UserService();
  
  // Add some users
  userService.addUser({ name: 'John Doe', email: 'john@example.com' });
  userService.addUser({ name: 'Jane Smith', email: 'jane@example.com' });
  
  // Display users
  console.log('Users:', userService.getUsers());
  
  // Find specific user
  const user = userService.getUserById(1);
  console.log('User 1:', user);
  
  console.log('✅ App completed successfully!');
}

// Run the app
if (require.main === module) {
  main();
}
