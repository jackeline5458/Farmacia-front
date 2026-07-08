function Footer() {
  return (
    <footer className="w-full bg-cyan-900 text-white py-4 mt-auto">
      <div className="container mx-auto text-center">
        <p className="font-semibold">
          Farmácia © {new Date().getFullYear()}
        </p>

        <p className="text-sm">
          Desenvolvido com React + TypeScript
        </p>
      </div>
    </footer>
  );
}

export default Footer;