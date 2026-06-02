const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let DB = {
  goals: [
    { id: 1, empId: 101, title: 'Complete React Training', progress: 60, status: 'In Progress', dueDate: '2026-10-15', selfAssessed: false, selfRating: 0, selfComments: '' },
    { id: 2, empId: 101, title: 'Improve Code Quality', progress: 0, status: 'Not Started', dueDate: '2026-11-01', selfAssessed: false, selfRating: 0, selfComments: '' },
    { id: 3, empId: 101, title: 'Team Collaboration', progress: 100, status: 'Completed', dueDate: '2026-09-30', selfAssessed: true, selfRating: 5, selfComments: 'Did well' },
  ],
  employees: [
    { id: 101, name: 'Bhargav Kumar', role: 'Developer', manager: 'Suresh', managerRating: 0, managerComments: '', finalStatus: 'Pending', hrRating: 0, hrComments: '' },
    { id: 102, name: 'Ravi Kumar', role: 'Tester', manager: 'Suresh', managerRating: 0, managerComments: '', finalStatus: 'Pending', hrRating: 0, hrComments: '' },
  ]
};

export const mockApi = {
  login: async (username, password) => {
    await delay(300);
    if (username === 'emp') return { data: { token: 'fake-emp-token', role: 'employee', userId: 101 } };
    if (username === 'mgr') return { data: { token: 'fake-mgr-token', role: 'manager' } };
    if (username === 'hr') return { data: { token: 'fake-hr-token', role: 'hr' } };
    throw new Error('Invalid credentials');
  },

  getMyGoals: async () => {
    await delay(500);
    return { data: DB.goals.filter(g => g.empId === 101) };
  },
  createGoal: async (payload) => {
    await delay(500);
    const newGoal = {...payload, id: Date.now(), empId: 101, progress: 0, status: 'In Progress', selfAssessed: false, selfRating: 0, selfComments: '' };
    DB.goals.push(newGoal);
    return { data: newGoal };
  },
  submitSelfAssessment: async (payload) => {
    await delay(500);
    const goal = DB.goals.find(g => g.id === Number(payload.goalId));
    if (goal) {
      goal.selfAssessed = true;
      goal.selfRating = payload.rating;
      goal.selfComments = payload.comments;
      goal.status = 'Self-Appraisal Done';
    }
    const emp = DB.employees.find(e => e.id === 101);
    if (emp) emp.finalStatus = 'Self-Appraisal Done';
    return { data: { success: true } };
  },

  getManagerStats: async () => {
    await delay(500);
    const pending = DB.employees.filter(e => e.finalStatus === 'Self-Appraisal Done').length;
    const completed = DB.employees.filter(e => e.finalStatus === 'Manager Review Done' || e.finalStatus === 'HR Review Done').length;
    return { data: { total: DB.employees.length, pending, completed } };
  },
  getTeam: async () => {
    await delay(500);
    return { data: DB.employees.map(e => ({...e, activeGoals: DB.goals.filter(g => g.empId === e.id).length })) };
  },
  getPendingReviews: async () => {
    await delay(500);
    const pending = DB.employees.filter(e => e.finalStatus === 'Self-Appraisal Done');
    const result = pending.map(emp => {
      const goal = DB.goals.find(g => g.empId === emp.id && g.selfAssessed);
      return { ...emp, empRating: goal? goal.selfRating : 0 };
    });
    return { data: result };
  },
  getEmployeeForReview: async (empId) => {
    await delay(500);
    const emp = DB.employees.find(e => e.id === Number(empId));
    const goal = DB.goals.find(g => g.empId === Number(empId) && g.selfAssessed);
    return { data: { ...emp, empRating: goal?.selfRating, selfComments: goal?.selfComments } };
  },
  submitManagerReview: async (payload) => {
    await delay(500);
    const emp = DB.employees.find(e => e.id === Number(payload.empId));
    if (emp) {
      emp.managerRating = payload.managerRating;
      emp.managerComments = payload.managerComments;
      emp.finalStatus = 'Manager Review Done';
    }
    return { data: { success: true } };
  },

  getHRStats: async () => {
    await delay(500);
    const completed = DB.employees.filter(e => e.finalStatus === 'HR Review Done').length;
    return { data: { totalEmployees: DB.employees.length, reviewsDone: completed, pending: DB.employees.length - completed } };
  },
  getAllEmployeesForHR: async () => {
    await delay(500);
    return { data: DB.employees.map(e => ({
      ...e,
      status: e.finalStatus,
      empRating: DB.goals.find(g => g.empId === e.id)?.selfRating || 0
    }))};
  },
  submitHRRating: async (payload) => {
    await delay(500);
    const emp = DB.employees.find(e => e.id === Number(payload.empId));
    if (emp) {
      emp.hrRating = payload.hrRating;
      emp.hrComments = payload.hrComments;
      emp.finalStatus = 'HR Review Done';
    }
    return { data: { success: true } };
  },
};