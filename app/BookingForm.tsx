"use client";

export default function BookingForm() {
  return (
    <form>
      <label>
        主人姓名
        <input type="text" placeholder="例如：王小姐" />
      </label>
      <label>
        联系电话
        <input type="tel" placeholder="用于确认预约" />
      </label>
      <label>
        宠物类型
        <select defaultValue="小型犬">
          <option>小型犬</option>
          <option>中大型犬</option>
          <option>猫咪</option>
          <option>其他宠物</option>
        </select>
      </label>
      <label>
        期望时间
        <input type="datetime-local" />
      </label>
      <label className="full">
        洗护需求
        <textarea placeholder="例如：基础洗护、造型修剪、毛发打结、第一次洗澡等" />
      </label>
      <button
        className="btn form-submit"
        type="button"
        onClick={() => alert("预约信息已记录，门店会尽快与您确认。")}
      >
        提交预约
      </button>
    </form>
  );
}
