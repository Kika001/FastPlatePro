import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { users } from '@/lib/db/schema';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config({ path: '.env.local' });

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is required');
}

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql);

async function seed() {
  try {
    console.log('🌱 Initialisation de la base de données...');

    // Créer un utilisateur admin par défaut
    const adminPassword = await bcrypt.hash('admin123', 10);
    
    await db.insert(users).values({
      email: 'admin@example.com',
      full_name: 'Administrateur',
      password: adminPassword,
      role: 'admin',
    }).onConflictDoNothing();

    console.log('✅ Utilisateur admin créé:');
    console.log('   Email: admin@example.com');
    console.log('   Mot de passe: admin123');
    console.log('');

    // Créer un utilisateur manager par défaut
    const managerPassword = await bcrypt.hash('manager123', 10);
    await db.insert(users).values({
      email: 'manager@example.com',
      full_name: 'Manager Test',
      password: managerPassword,
      role: 'manager',
    }).onConflictDoNothing();
    console.log('✅ Utilisateur manager créé:');
    console.log('   Email: manager@example.com');
    console.log('   Mot de passe: manager123');
    console.log('');
    console.log('⚠️  IMPORTANT: Changez ces mots de passe après la première connexion!');
    console.log('');
    console.log('🎉 Base de données initialisée avec succès!');

  // Créer un utilisateur chef par défaut
    const chefPassword = await bcrypt.hash('chef123', 10);
    await db.insert(users).values({
      email: 'chef@example.com',
      full_name: 'Chef Test',
      password: chefPassword,
      role: 'chef',
    }).onConflictDoNothing();
    console.log('✅ Utilisateur Cuisinier créé:');
    console.log('   Email: chef@example.com');
    console.log('   Mot de passe: chef123');
    console.log('');
    console.log('⚠️  IMPORTANT: Changez ces mots de passe après la première connexion!');
    console.log('');
    console.log('🎉 Base de données initialisée avec succès!');

  // Créer un utilisateur cashier par défaut
    const cashierPassword = await bcrypt.hash('cashier123', 10);
    await db.insert(users).values({
      email: 'cashier@example.com',
      full_name: 'Cashier Test',
      password: cashierPassword,
      role: 'cashier',
    }).onConflictDoNothing();
    console.log('✅ Utilisateur caissier créé:');
    console.log('   Email: cashier@example.com');
    console.log('   Mot de passe: cashier123');
    console.log('');
    console.log('⚠️  IMPORTANT: Changez ces mots de passe après la première connexion!');
    console.log('');
    console.log('🎉 Base de données initialisée avec succès!');

  // Créer un utilisateur employee par défaut
    const employeePassword = await bcrypt.hash('employee123', 10);
    await db.insert(users).values({
      email: 'employee@example.com',
      full_name: 'Employee Test',
      password: employeePassword,
      role: 'employee',
    }).onConflictDoNothing();
    console.log('✅ Utilisateur employé créé:');
    console.log('   Email: employee@example.com');
    console.log('   Mot de passe: employee123');
    console.log('');
    console.log('⚠️  IMPORTANT: Changez ces mots de passe après la première connexion!');
    console.log('');
    console.log('🎉 Base de données initialisée avec succès!');
  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation:', error);
    process.exit(1);
  }
}

seed();