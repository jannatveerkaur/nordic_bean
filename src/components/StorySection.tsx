const StorySection = () => {
  return (
    <section id="story" className="border-t border-border py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 font-body text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
            Our Story
          </p>
          <h2 className="mb-8 font-heading text-3xl font-semibold lg:text-4xl">
            From Nordic Forests<br />to Your Morning Cup
          </h2>
          <p className="font-body text-sm leading-relaxed text-muted-foreground">
            Born in the fjords of Norway, Nordic Bean brings the quiet intention of Scandinavian
            living to every roast. We partner directly with farms across East Africa and Central America,
            roasting in small batches to honour each bean's unique character. No shortcuts. No compromise.
            Just exceptional coffee.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
