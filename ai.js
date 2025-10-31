const providers = [
  {name: 'Aisha Cleaning Team', rating: 4.9, category: 'Cleaning'},
  {name: 'Dhofar Sparkle Clean', rating: 4.7, category: 'Cleaning'},
  {name: 'Salma Home Salon', rating: 4.8, category: 'Salon'},
  {name: 'Boulevard Ladies Care', rating: 4.6, category: 'Salon'},
  {name: 'Ali AC Services', rating: 4.9, category: 'AC'},
  {name: 'ColdBreeze Maintenance', rating: 4.5, category: 'AC'}
];
function runAI() {
  const selected = document.getElementById('aiService').value;
  const matches = providers.filter(p => p.category === selected).sort((a,b) => b.rating - a.rating);
  const best = matches[0];
  document.getElementById('aiResult').innerText = `Recommended: ${best.name} (Rating: ${best.rating})`;
}