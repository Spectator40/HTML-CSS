function addRow() {
    var table = document.getElementById("table");
    // console.log(table);
    var length = table.rows.length;
    var newRow = table.insertRow(length);
    console.log(newRow);

    //插入列节点对象
    var nameCol = newRow.insertCell(0);
    var phoneCol = newRow.insertCell(1);
    var actionCol = newRow.insertCell(2);   

    //插入列内容
    nameCol.innerHTML = '请输入姓名';
    phoneCol.innerHTML = '请输入联系方式';
    actionCol.innerHTML = '<button onclick="editRow(this)">编辑</button> <button onclick="deleteRow(this)">删除</button>';

}

 //删除函数
function deleteRow(button) {
    var row = button.parentNode.parentNode;
    row.parentNode.removeChild(row);
}            


function editRow(button) {
    var row = button.parentNode.parentNode;
    var nameCell = row.cells[0];
    var phoneCell = row.cells[1];

    var inputName = prompt("请输入新的姓名：", nameCell.innerHTML);
    var inputPhone = prompt("请输入新的联系方式：", phoneCell.innerHTML);
    if (inputName !== null) {
        nameCell.innerHTML = inputName;
    }
    else
        nameCell.innerHTML = "无输入";
    if (inputPhone !== null) {
        phoneCell.innerHTML = inputPhone;
    }
    else
        phoneCell.innerHTML = "无输入";
}