
class ContentPlanner {
  constructor() {
    this.storageKey = 'smack-plans';
  }

  getPlans() {
    const plans = localStorage.getItem(this.storageKey);

    return plans ? JSON.parse(plans) : [];
  }

  addPlan(idea, date) {
    const plans = this.getPlans();

    const newPlan = {
      id: Date.now(),
      idea,
      date,
    };

    plans.push(newPlan);

    localStorage.setItem(this.storageKey, JSON.stringify(plans));

    return plans;
  }

  removePlan(id) {
    const plans = this.getPlans();

    const updatedPlans = plans.filter((plan) => {
        return plan.id !== id;
    });

    localStorage.setItem(this.storageKey, JSON.stringify(updatedPlans));

    return updatedPlans;
    }
}

export default ContentPlanner;
