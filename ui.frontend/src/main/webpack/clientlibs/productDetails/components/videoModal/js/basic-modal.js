export function hideModal(modal) { // second parameter backdrop
  try {
    modal.classList.remove('show');
    document.body.style.overflow = 'unset';
    modal.style.display = 'none';
  } catch (error) {
    
  }
}

export function showModal(modal) { 
  try {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    modal.classList.add('show');
  } catch (error) {
    
  }
}
