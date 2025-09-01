let formEle = document.querySelector(`form`),
    formInputs = formEle.querySelectorAll(`form input`),
    newTable = document.querySelector(`table tbody`),
    noStudent = document.querySelector(`tbody .no-student`),
    submitBtn = formEle.querySelector(`button`),
    flags = [false,false,false,false,false],
    finalFlag = false,
    students = JSON.parse(localStorage.getItem("students")) || [],
    editBtn = formEle.querySelector("button"),
    editedStudentId,
    id = parseInt(localStorage.getItem("id")) || 0;

if(!localStorage.getItem(`students`)){
    noStudent.classList.add(`show`);
}else{
   for(let student of students){
        showStudent(student);
    } 
}








// Prevent form submission by pressing the Enter key.
formEle.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();  // Prevent  submissin.
    }
});

//checks if the input isn't valid.
formInputs.forEach(function(formInput,index){
    formInput.addEventListener(`blur`,()=>{
    checkInput(formInput);

     if(formInput.getAttribute(`data-flag`) == `true`){
        flags[index] = true;
    }else{
        flags[index] = false;
    }
        
    });
});

submitBtn.addEventListener(`click`, function (e) {
    e.preventDefault();
    //final check on the inputs.
    for(let flag of flags){
        if(flag){
            finalFlag= true;
        }else{
            finalFlag= false;
            break;
        }
    }

    if(finalFlag){
        if(formEle.dataset.type == `add`){
            let newStuden = newStudentInfo(++id);//put the student info into an object.

            students.push(newStuden);//put the object(student info) into an array of objects.

            updateLocalStorage();//update the id and students info in the local storage.

            if(localStorage.getItem(`students`)){
                noStudent.classList.remove(`show`);//remove the no students sign when entring info into the local storage.
            }
            showStudent(newStuden);//show the student info in the table under the form.
            formEle.reset();//reset after submiting the info.
            finalFlag = false;
        }
          
    }
    if(formEle.dataset.type == `edit`){
        formInputs.forEach(function(formInput,index){
                checkInput(formInput);
                 if(formInput.getAttribute(`data-flag`) == `true`){
                    flags[index] = true;
                }else{
                    flags[index] = false;
                }
            }
        );
        //final check on the inputs.
        for(let flag of flags){
            if(flag){
                finalFlag= true;
            }else{
                finalFlag= false;
                break;
            }
        }
       if(finalFlag){
            let editedTable = document.querySelector(`[data-id="${editedStudentId}"]`);//the edited table.
           /*  let editedStudent = students.filter(function(student){ return student.id == editedStudentId });//the student info that is being edited. */
            let editedStudent = newStudentInfo(editedStudentId);
            showEditedStudent(editedTable,editedStudent);
            students.forEach(function (student,index) {
                if(editedStudent.id == student.id){
                    students[index] = editedStudent;
                    console.log(student);
                    console.log(students);
                    return;
                }
            })
            updateLocalStorage();
            formEle.reset();//reset after submiting the info.
            endOfEdit();//return the form into its normal state.
        }
        
        
        
    }  
     
    else{
        return 0;//prevent regestiring the output in case it isn't valid.
    }
    
         

});

