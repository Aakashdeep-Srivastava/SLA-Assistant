const handleCreateHabit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabit.title.trim()) return;

    try {
      await apiService.createHabit(
        newHabit.title,
        newHabit.category,
        newHabit.frequency,
        1,
        '#10B981'
      );
      
      setNewHabit({ title: '', category: 'waste_reduction', frequency: 'daily' });
      setShowCreateForm(false);
      
      // Refresh habits list
      fetchHabits();
      
      alert('Habit created successfully!');
    } catch (error) {
      console.error('Error creating habit:', error);
      alert('Failed to create habit. Please try again.');
    }
  };

  const handleCompleteHabit = async (habitId: string) => {
    try {
      await apiService.completeHabit(habitId);
      
      // Refresh habits list
      fetchHabits();
      
    } catch (error) {
      console.error('Error completing habit:', error);
      alert('Failed to complete habit. Please try again.');
    }
  };

  const handleDeleteHabit = async (habitId: string) => {
    if (!confirm('Are you sure you want to delete this habit?')) return;
    
    try {
      await apiService.deleteHabit(habitId);
      
      // Refresh habits list
      fetchHabits();
      
      alert('Habit deleted successfully!');
    } catch (error) {
      console.error('Error deleting habit:', error);
      alert('Failed to delete habit. Please try again.');
    }
  };

  const fetchHabits = async () => {
    try {
      const response = await apiService.getHabits();
      setHabits(response.habits || []);
    } catch (error) {
      console.error('Error fetching habits:', error);
    }
  };

  React.useEffect(() => {
    fetchHabits();
  }, []);