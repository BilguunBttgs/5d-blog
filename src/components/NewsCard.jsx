export const NewsCard = (props) => {
  return (
    <div className="w-[272px]">
      <img src="./image1.png" alt="" className="mb-4" />

      <div>
        <span className="text-sm text-gray-500">DESIGN · 5MIN</span>
      </div>
      <h2 className="font-sans text-2xl font-bold mb-2 text-black">
        {props.title}
      </h2>
      <p className="font-mono text-[#444748]">{props.desc}</p>
    </div>
  );
};
