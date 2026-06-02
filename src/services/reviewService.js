// ⚠️ MOCK DATA
export const submitSelfAssessment = async (data) => {
    console.log('Submitting:', data)
    return { success: true, id: Date.now() }
  }
  
  export const getMyReviews = async () => {
    return [
      { id: 1, cycle: 'Q1 2024', selfRating: 4, managerRating: 4, status: 'Completed' },
      { id: 2, cycle: 'Q2 2024', selfRating: 5, managerRating: null, status: 'Submitted' }
    ]
  }