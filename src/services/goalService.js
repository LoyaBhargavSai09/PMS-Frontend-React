// ⚠️ MOCK DATA
export const getGoals = async (userId) => {
    return [
      { id: 1, title: 'Complete React Training', status: 'In Progress', progress: 60 },
      { id: 2, title: 'Improve Code Quality', status: 'Not Started', progress: 0 },
      { id: 3, title: 'Team Collaboration', status: 'Completed', progress: 100 }
    ]
  }
  
  export const createGoal = async (goalData) => {
    return { id: Date.now(),...goalData, status: 'Not Started', progress: 0 }
  }