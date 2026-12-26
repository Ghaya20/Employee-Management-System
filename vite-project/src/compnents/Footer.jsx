const Footer = () => {
  return (
    <div>
      <footer className="bg-[#C4DAD2] text-center text-2xl h-40">
        <p className="py-7">All rights reserved</p>
        <div className="text-xs font-bold pb-7">
          <p>@{new Date().getFullYear()} Empman </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
