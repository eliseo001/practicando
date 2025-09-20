document.addEventListener('DOMContentLoaded', () => 
    {
    const buttons = document.querySelectorAll('button[app-role="add"]');
   
    const input = document.querySelector('input[app-role="input"]');

    if (buttons.length > 0) {
        buttons.forEach(button => {
            
            button.addEventListener('click', () => 
                {
                const nameList = button.getAttribute('app-target');
                
                const list = document.querySelector(`ul[app-name="${nameList}"]`);

                if (list && input && input.value.trim() !== '') {
                    const newItem = document.createElement('li');
                    
                    newItem.textContent = input.value;

                    
                    const removeBtn = document.createElement('button');
                    
                    removeBtn.textContent = '❌'; 
                    
                    removeBtn.style.marginLeft = '10px';
                    
                    removeBtn.addEventListener('click', () => 
                        {
                        newItem.remove(); 
                    });

                   
                    newItem.appendChild(removeBtn); 
                    list.appendChild(newItem);      
                   
                }
            });
        });
    }
});