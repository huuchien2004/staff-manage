class Staff {
  constructor(
    _id,
    _name,
    _email,
    _password,
    _workDate,
    _salary,
    _position,
    workHours,
  ) {
    this.id = _id;
    this.name = _name;
    this.email = _email;
    this.password = _password;
    this.workDate = _workDate;
    this.salary = Number(_salary);
    this.position = _position;
    this.workHours = Number(workHours);
    this.totalSalary = this.caclTotalSalary();
    this.type = this.getType();
  }

  //Method
  caclTotalSalary() {
    if (this.position === "Sếp") {
      return this.salary * 3;
    } else if (this.position === "Trưởng phòng") {
      return this.salary * 2;
    } else {
      return this.salary;
    }
  }

  getType() {
    if (this.workHours >= 192) {
      return "Xuất sắc";
    } else if (this.workHours >= 176) {
      return "Giỏi";
    } else if (this.workHours >= 160) {
      return "Khá";
    } else {
      return "Trung bình";
    }
  }
}
export default Staff;
