const QuoteSection = () => {
  return (
    <section className="py-20 bg-[#F8FFFF]">
      <div className="max-w-8xl h-100 mx-auto px-4 bg-[#68C4D1] sm:px-6 lg:px-8 text-center flex items-center justify-center rounded-lg shadow-lg">
        <blockquote className="text-white">
          <p className="text-2xl md:text-3xl lg:text-3xl w-5xl font-light  leading-relaxed mb-8">
            "Every child is a different kind of flower, and all together, they make this world a beautiful garden. 
            Our role is to nurture each unique bloom with patience, understanding, and unconditional support."
          </p>
          <footer className="text-brand-100">
            <cite className="text-xl font-semibold not-italic">— AJ, Child Psychologist</cite>
          </footer>
        </blockquote>
      </div>
    </section>
  );
};

export default QuoteSection;