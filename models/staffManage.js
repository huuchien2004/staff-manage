class StaffManage {
  constructor() {
    this.arrStaff = [];
  }

  addStaff(staff) {
    this.arrStaff.push(staff);
  }
  findIndexStaff(id) {
    return this.arrStaff.findIndex((staffItem) => staffItem.id === id);
  }
  getStaffById(id) {
    return this.arrStaff.find((staffItem) => staffItem.id === id) || null;
  }

  updateStaff(staff) {
    const index = this.findIndexStaff(staff.id);
    if (index !== -1) {
      this.arrStaff[index] = staff;
    }
  }

  deleteStaff(id) {
    const index = this.findIndexStaff(id);
    if (index !== -1) {
      this.arrStaff.splice(index, 1);
    }
  }
}
export default StaffManage;
