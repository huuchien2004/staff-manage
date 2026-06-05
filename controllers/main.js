import Staff from "../models/staff.js";
import StaffManage from "../models/staffManage.js";
import Validation from "../models/validation.js";

const staffManage = new StaffManage();
const validation = new Validation();

const domCache = {};
function getId(id) {
  if (!domCache[id]) {
    domCache[id] = document.getElementById(id);
  }
  return domCache[id];
}
// Lấy thông tin nhân viên
function getInfoStaff() {
  const id = getId("tknv").value;
  const name = getId("name").value;
  const email = getId("email").value;
  const pass = getId("password").value;
  const date = getId("datepicker").value;
  const salary = getId("luongCB").value;
  const position = getId("chucvu").value;
  const workHours = getId("gioLam").value;

  const staff = new Staff(
    id,
    name,
    email,
    pass,
    date,
    salary,
    position,
    workHours,
  );
  return staff;
}

getLocalStoge();
// Hiển thị nhân viên
function renderStaff(list) {
  let content = "";
  for (let i = 0; i < list.length; i++) {
    const staff = list[i];
    content += `
        <tr>
            <td>${staff.id}</td>
            <td>${staff.name}</td>
            <td>${staff.email}</td>
            <td>${staff.workDate}</td>
            <td>${staff.position}</td>
            <td>${staff.totalSalary}</td>
            <td>${staff.type}</td>
            <td>
                <button onclick="handleEdit('${staff.id}')" class="btn btn-primary" data-toggle="modal" data-target="#myModal">Sửa</button>
                <button onclick="handleDelete('${staff.id}')" class="btn btn-danger">Xóa</button>
            </td>
        </tr>
        `;
  }
  getId("tableDanhSach").innerHTML = content;
}
// Lưu xuống local storage
function setLocalStoge() {
  const dataString = JSON.stringify(staffManage.arrStaff);
  localStorage.setItem("DS_NhanVien", dataString);
}
// Lấy từ local storage
function getLocalStoge() {
  const dataString = localStorage.getItem("DS_NhanVien");
  if (dataString) {
    const data = JSON.parse(dataString);
    staffManage.arrStaff = data;
    renderStaff(staffManage.arrStaff);
  } else {
    staffManage.arrStaff = [];
    renderStaff(staffManage.arrStaff);
  }
}

// Hàm xóa thông báo lỗi validation
function clearValidationErrors() {
  const errorDivs = [
    "tbTKNV",
    "tbTen",
    "tbEmail",
    "tbMatKhau",
    "tbNgay",
    "tbLuongCB",
    "tbChucVu",
    "tbGiolam",
  ];
  errorDivs.forEach((divId) => {
    const element = getId(divId);
    if (element) {
      element.innerHTML = "";
      element.style.display = "none";
    }
  });
}

// Modal
getId("btnThem").onclick = function () {
  getId("btnThemNV").style.display = "block";
  getId("header-title").innerHTML = "Thêm nhân viên";
  getId("btnCapNhat").style.display = "none";
  getId("tknv").disabled = false;

  getId("staffForm").reset();
  clearValidationErrors();
};

// Hàm validate thông tin nhân viên
function validateStaff(staff) {
  let isValid = true;

  // 1. Kiểm tra tài khoản (tknv)
  const isEdit = getId("tknv").disabled;
  isValid &=
    validation.checkEmpty(staff.id, "tbTKNV", "Tài khoản không được để trống") &&
    validation.checkLength(staff.id, "tbTKNV", "Tài khoản phải từ 4 đến 6 ký tự", 4, 6) &&
    validation.checkNumber(staff.id, "tbTKNV", "Tài khoản phải là ký tự số") &&
    (isEdit || staffManage.findIndexStaff(staff.id) === -1 || (function () {
      const element = getId("tbTKNV");
      if (element) {
        element.innerHTML = "Tài khoản này đã tồn tại";
        element.style.display = "block";
      }
      return false;
    })());

  // 2. Kiểm tra tên nhân viên (phải là chữ, không để trống)
  isValid &=
    validation.checkEmpty(staff.name, "tbTen", "Họ và tên không được để trống") &&
    validation.checkLetter(staff.name, "tbTen", "Họ và tên phải là chữ");

  // 3. Kiểm tra email (phải đúng định dạng, không để trống)
  isValid &=
    validation.checkEmpty(staff.email, "tbEmail", "Email không được để trống") &&
    validation.checkEmail(staff.email, "tbEmail", "Email không đúng định dạng");

  // 4. Kiểm tra mật khẩu (từ 6-10 ký tự, chứa ít nhất 1 số, 1 chữ in hoa, 1 ký tự đặc biệt, không để trống)
  isValid &=
    validation.checkEmpty(staff.password, "tbMatKhau", "Mật khẩu không được để trống") &&
    validation.checkPassword(staff.password, "tbMatKhau", "Mật khẩu phải từ 6-10 ký tự, chứa ít nhất 1 số, 1 chữ in hoa, 1 ký tự đặc biệt");

  // 5. Kiểm tra ngày làm (không để trống, định dạng mm/dd/yyyy)
  isValid &=
    validation.checkEmpty(staff.workDate, "tbNgay", "Ngày làm không được để trống") &&
    validation.checkDate(staff.workDate, "tbNgay", "Ngày làm phải đúng định dạng mm/dd/yyyy");

  // 6. Kiểm tra lương cơ bản (từ 1,000,000 - 20,000,000, không để trống)
  const rawSalary = getId("luongCB").value;
  isValid &=
    validation.checkEmpty(rawSalary, "tbLuongCB", "Lương cơ bản không được để trống") &&
    validation.checkNumber(rawSalary, "tbLuongCB", "Lương cơ bản phải là số") &&
    validation.checkValueRange(rawSalary, "tbLuongCB", "Lương cơ bản phải từ 1.000.000 đến 20.000.000 VNĐ", 1000000, 20000000);

  // 7. Kiểm tra chức vụ (phải chọn chức vụ hợp lệ)
  isValid &= validation.checkPosition(staff.position, "tbChucVu", "Vui lòng chọn chức vụ hợp lệ");

  // 8. Kiểm tra giờ làm (từ 80 - 200 giờ, không để trống)
  const rawWorkHours = getId("gioLam").value;
  isValid &=
    validation.checkEmpty(rawWorkHours, "tbGiolam", "Giờ làm không được để trống") &&
    validation.checkNumber(rawWorkHours, "tbGiolam", "Giờ làm phải là số") &&
    validation.checkValueRange(rawWorkHours, "tbGiolam", "Giờ làm phải từ 80 đến 200 giờ", 80, 200);

  return !!isValid;
}

// Thêm nhân viên
const btnThemNV = getId("btnThemNV");
btnThemNV.onclick = function () {
  const staff = getInfoStaff();
  if (!staff) return;

  if (!validateStaff(staff)) {
    return;
  }

  staffManage.addStaff(staff);

  renderStaff(staffManage.arrStaff);
  setLocalStoge();
  
  // Đóng modal khi thêm nhân viên thành công
  getId("btnDong").click();
};

// Hiển thị thông tin nhân viên cần chỉnh sửa
function handleEdit(id) {
  clearValidationErrors();

  getId("btnThemNV").style.display = "none";
  getId("header-title").innerHTML = "Cập nhật nhân viên";
  getId("btnCapNhat").style.display = "block";

  const staff = staffManage.getStaffById(id);
  if (staff) {
    getId("tknv").value = staff.id;
    getId("tknv").disabled = true;
    getId("name").value = staff.name;
    getId("email").value = staff.email;
    getId("password").value = staff.password;
    getId("datepicker").value = staff.workDate;
    getId("luongCB").value = staff.salary;
    getId("chucvu").value = staff.position;
    getId("gioLam").value = staff.workHours;
  }
}
window.handleEdit = handleEdit;

getId("btnCapNhat").onclick = function () {
  const staff = getInfoStaff();
  if (!staff) return;

  if (!validateStaff(staff)) {
    return;
  }

  staffManage.updateStaff(staff);
  renderStaff(staffManage.arrStaff);
  setLocalStoge();
  getId("btnDong").click();
};

function handleDelete(id) {
  const isConfirm = confirm("Bạn có chắc chắn muốn xóa nhân viên này không?");
  if (isConfirm) {
    staffManage.deleteStaff(id);
    renderStaff(staffManage.arrStaff);
    setLocalStoge();
  }
}
window.handleDelete = handleDelete;

// Hàm bỏ dấu Tiếng Việt để tìm kiếm không dấu/có dấu đều được
function removeVietnameseTones(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d");
}

// Hàm tìm kiếm nhân viên theo loại
function searchStaff() {
  const keyword = getId("searchName").value.trim().toLowerCase();
  if (!keyword) {
    renderStaff(staffManage.arrStaff);
    return;
  }

  const processedKeyword = removeVietnameseTones(keyword);

  const filteredStaff = staffManage.arrStaff.filter((staff) => {
    const type = staff.type || "";
    return removeVietnameseTones(type.toLowerCase()).includes(processedKeyword);
  });

  renderStaff(filteredStaff);
}

// Gán sự kiện click cho nút tìm kiếm
getId("btnTimNV").onclick = searchStaff;

// Gán sự kiện input cho ô tìm kiếm để lọc trực tiếp khi gõ và hiển thị lại danh sách khi xóa
getId("searchName").oninput = searchStaff;

