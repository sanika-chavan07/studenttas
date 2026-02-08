const cl = console.log;
const stdContainer = document.getElementById('stdContainer') 
const stdForm = document.getElementById('stdForm') 
const stdAddBtn = document.getElementById('stdAddBtn') 
const stdUpdatedBtn = document.getElementById('stdUpdatedBtn') 
const fnameControl = document.getElementById('fname') 
const lnameControl = document.getElementById('lname') 
const emailControl = document.getElementById('email') 
const contactControl = document.getElementById('contact') 



let stdArr = [
    {
        fname: 'Jhon',
        lname: 'Doe',
        email: 'jdoe@gmail.com',
        contact: '1234567890',
        stdId: '6edf782c-2b0d-4fc8-b013-5468a45891fb'
    },
    {
        fname: 'May',
        lname: 'Doe',
        email: 'may@gmail.com',
        contact: '7895642310',
        stdId: '678978798c-2b0d-4fc8-b013-5468a45891fb'
    },
    {
        fname: 'June',
        lname: 'Doe',
        email: 'jun@gmail.com',
        contact: '9876543210',
        stdId: 'ee08e859-7c9e-40dd-9b92-2b698dbf9db7'
    }
]

function snackbar(msg){
    Swal.fire({
        title: msg,
        icon: 'success',
        timer: 3000
    })
}

const uuid = () => {
    return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(/[xy]/g, character => {
        const random = (Math.random() * 16) | 0
        const value = character === 'x'
            ? random
            : (random & 0x3) | 0x8

        return value.toString(16)
    })
}



function createStdTrs(arr) {
    let result = ''
    arr.forEach((ele, i) => {
        result += ` <tr id="${ele.stdId}">
                        <td>${i + 1}</td>
                        <td>${ele.fname} ${ele.lname}</td>
                        <td>${ele.email}</td>
                        <td>${ele.contact}</td>
                        <td class="text-center">
                            <i onClick = "onEdit(this)" role="button" class="fa-solid fa-pen-to-square fa-2x text-success"></i>
                        </td>
                        <td class="text-center">
                            <i onClick = "onRemove(this)" role="button" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                        </td>
                    </tr>
                    
                `
    })

    stdContainer.innerHTML = result
}
createStdTrs(stdArr)


function onStdAdd(eve){
    eve.preventDefault()
    let stdObj={
        fname:fnameControl.value,
        lname:lnameControl.value,
        email:emailControl.value,
        contact:contactControl.value,
         stdId:uuid(),  
    }
     //cl(stdObj)
stdForm.reset()
stdArr.push(stdObj)


let tr=document.createElement('tr')
tr.id=stdObj.stdId;
tr.innerHTML=`
                                    <td>${stdArr.length}</td>
                                    <td>${stdObj.fname} ${stdObj.lname}</td>
                                    <td>${stdObj.email}</td>
                                    <td>${stdObj.contact}</td>
                                    <td class="text-center">
                                        <i onClick = "onEdit(this)"class="fa-solid fa-pen-to-square fa-2x text-success"></i>
                                    </td>
                                    <td class="text-center">
                                        <i onClick = "onRemove(this)" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                                    </td>

`
stdContainer.append(tr)
snackbar(`New Student ${stdObj.fname} ${stdObj.lname} is added successfully !!!`)

}
//******************   REMOVE ID *************/
function onRemove(ele){
    let REMOVE_ID=ele.closest('tr').id
    cl(REMOVE_ID)
    let getConfire=confirm("Are you Sure ,You want to remove this Todo")
    // cl(getConfire)
    if(getConfire){
 let getIndex=stdArr.findIndex(s=>s.stdId===REMOVE_ID)

 let std=stdArr.splice(getIndex,1)
 cl(std[0])
ele.closest('tr').remove()

let allstd=[...document.querySelectoAll("#stdContainer tr td:first-child")]
allstd.forEach((ele,i)=>{
    ele.innerHTML=i+1
})
       snackbar(`The student ${std[0].fname} ${std[0].lname} is removed successfully !!!`)
    }
}


//************ EDIT ID *********************
let EDIT_ID
function onEdit(ele){
    EDIT_ID=ele.closest('tr').id
    cl(EDIT_ID)
    let EDIT_OBJ=stdArr.find(t=>t.stdId===EDIT_ID)
    fnameControl.value=EDIT_OBJ.fname;
    lnameControl.value=EDIT_OBJ.lname;
    emailControl.value=EDIT_OBJ.email;
      contactControl.value=EDIT_OBJ.contact;
      stdAddBtn.classList.add("d-none")
      stdUpdatedBtn.classList.remove("d-none")
cl(EDIT_OBJ)

}
//***************** UPDATE Id   ************* */
function onStdUpdate(){


let UPDATE_OBJ={
    fname:fnameControl.value,
     lname:lnameControl.value,
        email:emailControl.value,
        contact:contactControl.value,
        stdId:EDIT_ID

}
cl(UPDATE_OBJ)
stdForm.reset();

let getIndex=stdArr.findIndex(s=>s.stdId===EDIT_ID)
cl(getIndex)
stdArr[getIndex]=UPDATE_OBJ
let tr=[...document.getElementById(EDIT_ID).children]
tr[1].innerText=`${UPDATE_OBJ.fname} ${UPDATE_OBJ.lname}`
tr[2].innerText=UPDATE_OBJ.email
tr[3].innerText=UPDATE_OBJ.contact
stdAddBtn.classList.remove("d-none")
stdUpdatedBtn.classList.add("d-none")
snackbar(`the Student ${UPDATE_OBJ.fname} ${UPDATE_OBJ.lname} is updated Successfully !!!`)
}

stdForm.addEventListener("submit",onStdAdd)
stdUpdatedBtn.addEventListener("click",onStdUpdate)