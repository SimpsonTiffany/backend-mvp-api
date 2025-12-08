const { sequelize, User, Project, Task } = require('../models');

(async () => {
    try {
        await sequelize.sync({ force: true });

        // Create users
        const user = await User.create({
            name: 'Test User',
            email: 'testuser@example.com'
        });

        // Create projects
        const project1 = await Project.create({
            title: 'Backend MVP Project',
            description: 'Core API development',
            userId: user.id
        });

        const project2 = await Project.create({
            title: 'Testing & Documentation',
            description: 'API testing and README work',
            userId: user.id
        });

        // Create tasks
        await Task.bulkCreate([
            { name: 'Set up database models', status: 'completed', projectId: project1.id },
            { name: 'Implement CRUD routes', status: 'pending', projectId: project1.id },
            { name: 'Write unit tests', status: 'pending', projectId: project2.id }
        ]);

        console.log('Seed data inserted successfully.');
        process.exit();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
})();
