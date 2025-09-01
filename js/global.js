//check if the info is correct by regex.
function checkInput (formInput){
    let inputName = formInput.name;
    let inputValue = formInput.value;
    let inputAlert = formInput.parentElement.nextElementSibling;

    if(inputName == `firstName`){
        let regex = /^(\ )*[a-zA-Z]{3,}(\ )*$/;
        if(inputValue == ""){
            inputAlert.classList.add(`show`);
            formInput.setAttribute(`data-flag`,`false`);
        }
        else if(!regex.test(inputValue)){
            inputAlert.textContent = `this input is invalid`;
            inputAlert.classList.add(`show`);
            formInput.setAttribute(`data-flag`,`false`);
        }else{
            inputAlert.classList.remove(`show`);
            formInput.setAttribute(`data-flag`,`true`);
        }
    }
    if(inputName == `lastName`){
        let regex = /^(\ )*[a-zA-Z]{3,}(\ )*$/;
        if(inputValue == ""){
            inputAlert.classList.add(`show`);
            formInput.setAttribute(`data-flag`,`false`);
        }
        else if(!regex.test(inputValue)){
            inputAlert.textContent = `this input is invalid`;
            inputAlert.classList.add(`show`);
            formInput.setAttribute(`data-flag`,`false`);
        }else{
            inputAlert.classList.remove(`show`);
            formInput.setAttribute(`data-flag`,`true`);
        }
    }
    if(inputName == `email`){
        let regex = /^(\ )*[A-Za-z0-9]+[\@]+(gmail.com)(\ )*$|^(\ )*[A-Za-z0-9]+[\@]+(yahoo.org)(\ )*$/;
        if(inputValue == ""){
            inputAlert.classList.add(`show`);
            formInput.setAttribute(`data-flag`,`false`);
        }
        else if(!regex.test(inputValue)){
            inputAlert.textContent = `this input is invalid`;
            inputAlert.classList.add(`show`);
            formInput.setAttribute(`data-flag`,`false`);
        }else{
            inputAlert.classList.remove(`show`);
            formInput.setAttribute(`data-flag`,`true`);
        }
    }
    if(inputName == `age`){
        let regex = /^(\ )*[1-9][0-9]{1}(\ )*$/;
        if(inputValue == ""){
            inputAlert.classList.add(`show`);
            formInput.setAttribute(`data-flag`,`false`);
        }
        else if(!regex.test(inputValue)){
            inputAlert.textContent = `this input is invalid`;
            inputAlert.classList.add(`show`);
            formInput.setAttribute(`data-flag`,`false`);
        }else{
            inputAlert.classList.remove(`show`);
            formInput.setAttribute(`data-flag`,`true`);
        }
    }
    if(inputName == `phone`){
        let regex = /^(\ )*(010)[0-9]{8}(\ )*$|(\ )*(012)[0-9]{8}(\ )*$|(\ )*(015)[0-9]{8}(\ )*$/;
        if(inputValue == ""){
            inputAlert.classList.add(`show`);
            formInput.setAttribute(`data-flag`,`false`);
        }
        else if(!regex.test(inputValue)){
            inputAlert.textContent = `this input is invalid`;
            inputAlert.classList.add(`show`);
            formInput.setAttribute(`data-flag`,`false`);
        }else{
            inputAlert.classList.remove(`show`);
            formInput.setAttribute(`data-flag`,`true`);
        }
    }
};


//put the student info into an object.
function newStudentInfo(id){

    let currentId = id;

    let student ={id: currentId};
    formInputs.forEach((formInput) =>{

     let inputName = formInput.name,
     inputValue = formInput.value;

     student[inputName] = inputValue;

    });
    return student;
}


//show the student info in the table under the form.
function showStudent(newStuden){

    newTable.innerHTML+=`
        <tr class="table-light" data-id ="${newStuden.id}">
            <th scope="row">${newStuden.id}</th>
            <td>${newStuden.firstName}</td>
            <td>${newStuden.lastName}</td>
            <td>${newStuden.email}</td>
            <td>${newStuden.age}</td>
            <td>${newStuden.phone}</td>
            <td><button type="button" class="btn btn-info" onclick = "editBtnFun(${newStuden.id})"><span>Edit</span></button> <button type="button" class="btn btn-danger" onclick = "deleteBtn(${newStuden.id},this)">Delete</button></td>
        </tr>
    `
}

function showEditedStudent(currentEditedTable,theEditedInfo){
    currentEditedTable.innerHTML =``;
    currentEditedTable.innerHTML = `
    <tr class="table-light" data-id ="${theEditedInfo.id}">
            <th scope="row">${theEditedInfo.id}</th>
            <td>${theEditedInfo.firstName}</td>
            <td>${theEditedInfo.lastName}</td>
            <td>${theEditedInfo.email}</td>
            <td>${theEditedInfo.age}</td>
            <td>${theEditedInfo.phone}</td>
            <td><button type="button" class="btn btn-info" onclick = "editBtnFun(${theEditedInfo.id})"><span>Edit</span></button> <button type="button" class="btn btn-danger" onclick = "deleteBtn(${theEditedInfo.id},this)">Delete</button></td>
        </tr>
    `;
}


//delete the wanted table when the delete button is clicked.
function deleteBtn(studentId,that){
    students = students.filter((student) =>{return student.id != studentId });
    updateLocalStorage();
    that.parentElement.parentElement.remove();
}
function editBtnFun (studentId){
    formEle.dataset.type = `edit`;
    editBtn.classList.replace(`btn-success`,`btn-info`);
    editBtn.textContent = `Edit`;
    formEle.setAttribute(`data-student-id`, studentId);
    let student = students.filter((student)=>{return student.id == studentId})[0];
    formInputs.forEach(function(formInput){
        formInput.value = student[formInput.name];
    });
    editedStudentId = studentId;
}
function endOfEdit(){
    formEle.dataset.type = `add`;
    editBtn.classList.replace(`btn-info`,`btn-success`);
    editBtn.textContent = `Add`;
}
//update the id and students info in the local storage.
function updateLocalStorage(){
    localStorage.setItem("id", id.toString());//store the id in the local storage.
    localStorage.setItem(`students`, JSON.stringify(students));//store the students info in the local storage.
}


