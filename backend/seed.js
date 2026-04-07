const mongoose = require('mongoose');
const dotenv   = require('dotenv');
dotenv.config();

const User   = require('./models/User');
const Group  = require('./models/Group');
const Notice = require('./models/Notice');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ MongoDB connected. Seeding...');

  // Clear existing data
  await User.deleteMany();
  await Group.deleteMany();
  await Notice.deleteMany();

  // ─── Create Admin ─────────────────────────────────────────
  const admin = await User.create({
    name:     'Admin User',
    email:    'admin@noticehub.com',
    password: 'admin123',
    role:     'admin',
    phone:    '+919876543210',
  });

  // ─── Create Students ──────────────────────────────────────
  const students = await User.insertMany([
    { name: 'Rahul Patil',  email: 'rahul@student.edu',  password: 'student123', role: 'student', phone: '+919000000001', rollNo: '2023001', semester: 'IV', department: 'MScIT' },
    { name: 'Priya Mehta',  email: 'priya@student.edu',  password: 'student123', role: 'student', phone: '+919000000002', rollNo: '2023002', semester: 'IV', department: 'MScIT' },
    { name: 'Akash Verma',  email: 'akash@student.edu',  password: 'student123', role: 'student', phone: '+919000000003', rollNo: '2023003', semester: 'II', department: 'MCA'   },
    { name: 'Sneha Desai',  email: 'sneha@student.edu',  password: 'student123', role: 'student', phone: '+919000000004', rollNo: '2023004', semester: 'IV', department: 'MScIT' },
  ]);

  // ─── Create Groups ────────────────────────────────────────
  const mscitSem4 = await Group.create({
    name:        'MScIT Sem IV',
    description: 'All MScIT Semester IV students',
    members:     students.filter(s => s.semester === 'IV').map(s => s._id),
    createdBy:   admin._id,
  });

  const allStudents = await Group.create({
    name:        'All Students',
    description: 'All active students',
    members:     students.map(s => s._id),
    createdBy:   admin._id,
  });

  // ─── Add groups to students ───────────────────────────────
  for (const student of students) {
    student.groups = [allStudents._id];
    if (student.semester === 'IV') student.groups.push(mscitSem4._id);
    await student.save();
  }

  // ─── Create Sample Notices ────────────────────────────────
  await Notice.insertMany([
    {
      title:        'Exam Schedule — Semester IV',
      body:         'The timetable for Semester IV examinations has been released. Exams begin from April 5th. Please check the schedule and report any discrepancies to the exam cell before March 30th.',
      category:     'urgent',
      createdBy:    admin._id,
      targetGroups: [mscitSem4._id],
      channels:     { email: true, whatsapp: true, portal: true },
      status:       'sent',
      sentAt:       new Date(),
    },
    {
      title:        'Annual Cultural Fest — Registration Open',
      body:         'Registrations are now open for Utsav 2026. Participate in dance, music, drama, and tech events. Last date to register is March 30th.',
      category:     'event',
      createdBy:    admin._id,
      targetGroups: [],
      channels:     { email: true, whatsapp: false, portal: true },
      status:       'sent',
      sentAt:       new Date(Date.now() - 86400000),
    },
    {
      title:        'Library Book Return Reminder',
      body:         'All students with overdue library books are requested to return them by March 27th. A fine of ₹5 per day will be charged after the due date.',
      category:     'reminder',
      createdBy:    admin._id,
      targetGroups: [],
      channels:     { email: false, whatsapp: true, portal: true },
      status:       'sent',
      sentAt:       new Date(Date.now() - 2 * 86400000),
    },
    {
      title:        'TCS Placement Drive — Walk-in',
      body:         'TCS is conducting a walk-in placement drive on March 28th at the auditorium. Eligible students from MScIT and MCA with 60%+ aggregate are invited to register before March 26th.',
      category:     'placement',
      createdBy:    admin._id,
      targetGroups: [mscitSem4._id],
      channels:     { email: true, whatsapp: true, portal: true },
      status:       'sent',
      sentAt:       new Date(Date.now() - 3 * 86400000),
    },
  ]);

  console.log('\n✅ Seed complete!');
  console.log('─────────────────────────────────');
  console.log('Admin   → admin@noticehub.com   / admin123');
  console.log('Student → rahul@student.edu     / student123');
  console.log('─────────────────────────────────\n');
  process.exit(0);
};

seed().catch(err => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
