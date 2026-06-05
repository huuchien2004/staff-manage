const PATTERNS = {
  number: /^[0-9]+$/,
  letter:
    /^[a-zA-Z_ÀÁÂÃÈÉÊẾÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểếỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪễệỉịọỏốồổỗộớờởỡợụủứừỬỮỰỲỴÝỶỸửữựỳỵỷỹ\s]+$/,
  email: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
  password: /^(?=.*\d)(?=.*[A-Z])(?=.*[\W_]).{6,10}$/,
  date: /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/,
};

const domCache = {};
function getDomElement(id) {
  if (!domCache[id]) {
    domCache[id] = document.getElementById(id);
  }
  return domCache[id];
}

export default class Validation {
  // Kiểm tra rỗng
  checkEmpty(value, divId, mess) {
    const element = getDomElement(divId);
    if (value === undefined || value === null || String(value).trim() === "") {
      if (element) {
        element.innerHTML = mess;
        element.style.display = "block";
      }
      return false;
    }
    if (element) {
      element.innerHTML = "";
      element.style.display = "none";
    }
    return true;
  }

  // Kiểm tra độ dài ký tự
  checkLength(value, divId, mess, min, max) {
    const element = getDomElement(divId);
    const length = String(value).trim().length;
    if (length >= min && length <= max) {
      if (element) {
        element.innerHTML = "";
        element.style.display = "none";
      }
      return true;
    }
    if (element) {
      element.innerHTML = mess;
      element.style.display = "block";
    }
    return false;
  }

  // Kiểm tra chỉ chứa số
  checkNumber(value, divId, mess) {
    const element = getDomElement(divId);
    if (PATTERNS.number.test(value)) {
      if (element) {
        element.innerHTML = "";
        element.style.display = "none";
      }
      return true;
    }
    if (element) {
      element.innerHTML = mess;
      element.style.display = "block";
    }
    return false;
  }

  // Kiểm tra chỉ chứa chữ
  checkLetter(value, divId, mess) {
    const element = getDomElement(divId);
    if (PATTERNS.letter.test(value.trim())) {
      if (element) {
        element.innerHTML = "";
        element.style.display = "none";
      }
      return true;
    }
    if (element) {
      element.innerHTML = mess;
      element.style.display = "block";
    }
    return false;
  }

  // Kiểm tra email đúng định dạng
  checkEmail(value, divId, mess) {
    const element = getDomElement(divId);
    if (PATTERNS.email.test(value.trim())) {
      if (element) {
        element.innerHTML = "";
        element.style.display = "none";
      }
      return true;
    }
    if (element) {
      element.innerHTML = mess;
      element.style.display = "block";
    }
    return false;
  }

  // Kiểm tra mật khẩu (từ 6-10 ký tự, ít nhất 1 số, 1 chữ hoa, 1 ký tự đặc biệt)
  checkPassword(value, divId, mess) {
    const element = getDomElement(divId);
    if (PATTERNS.password.test(value)) {
      if (element) {
        element.innerHTML = "";
        element.style.display = "none";
      }
      return true;
    }
    if (element) {
      element.innerHTML = mess;
      element.style.display = "block";
    }
    return false;
  }

  // Kiểm tra định dạng ngày mm/dd/yyyy
  checkDate(value, divId, mess) {
    const element = getDomElement(divId);
    if (PATTERNS.date.test(value.trim())) {
      if (element) {
        element.innerHTML = "";
        element.style.display = "none";
      }
      return true;
    }
    if (element) {
      element.innerHTML = mess;
      element.style.display = "block";
    }
    return false;
  }

  // Kiểm tra giá trị số trong khoảng [min, max]
  checkValueRange(value, divId, mess, min, max) {
    const element = getDomElement(divId);
    const num = Number(value);
    if (!isNaN(num) && num >= min && num <= max) {
      if (element) {
        element.innerHTML = "";
        element.style.display = "none";
      }
      return true;
    }
    if (element) {
      element.innerHTML = mess;
      element.style.display = "block";
    }
    return false;
  }

  // Kiểm tra chức vụ hợp lệ
  checkPosition(value, divId, mess) {
    const element = getDomElement(divId);
    if (value === "Sếp" || value === "Trưởng phòng" || value === "Nhân viên") {
      if (element) {
        element.innerHTML = "";
        element.style.display = "none";
      }
      return true;
    }
    if (element) {
      element.innerHTML = mess;
      element.style.display = "block";
    }
    return false;
  }
}
