function Invoice() {
  return (
    <>
      <div className="w-[672px] h-[72px] rounded-[8px] bg-white flex pt-[30px] pr-[30px] pb-[30px] pl-6 border border-black">
        <span className="text-[#C6CAE5] text-[15px] font-bold">#</span>
        <div className="text-black text-[15px] font-bold mr-7">RT3080</div>
        <div className="date">Due 19 Aug 2021</div>
        <div className="name">Jensen Huang</div>
        <div className="price">£ 1,800.90</div>
        <button>Paid</button>
        <button className="2"></button>
      </div>
    </>
  );
}

export default Invoice;
