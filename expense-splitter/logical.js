function addExpense() {
let expensePieChart; // Global variable to hold chart instance

function showExpensePieChart(expenseData) {
    // Prepare data
    const labels = expenseData.map(exp => exp.payer);
    const amounts = expenseData.map(exp => parseFloat(exp.amount));

    const colors = labels.map(() => `hsl(${Math.random() * 360}, 70%, 60%)`); // random colors

    const ctx = document.getElementById('expensePieChart').getContext('2d');

    if(expensePieChart) {
        expensePieChart.destroy(); // Remove previous chart
    }

    expensePieChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: amounts,
                backgroundColor: colors,
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ₹${context.raw.toFixed(2)}`;
                        }
                    }
                }
            }
        }
    });

    document.getElementById('expensePieChartContainer').style.display = 'block';
}
  showExpensePieChart(expenses);
}