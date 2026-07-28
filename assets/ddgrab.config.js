  tailwind.config = {
    theme: {
      extend: {
        colors: {
          canvas:   "#FAF9F7",
          card:     "#FFFFFF",
          ink:      "#111111",
          "ink-soft":"#666666",
          line:     "#ECEAE7",
          gold:     "#C8A96A",
          obsidian: "#14120F",
          wash:     "#F3EFE7"
        },
        fontFamily: {
          display: ['"Playfair Display"', 'Georgia', 'serif'],
          sans:    ['Inter', 'system-ui', '-apple-system', '"SF Pro Display"', 'sans-serif']
        },
        borderRadius: { card: "24px", btn: "14px", img: "20px", panel: "32px" },
        spacing: { 's1':'32px', 's2':'40px', 's3':'64px', 's4':'96px' },
        maxWidth: { shell: "1600px" },
        boxShadow: {
          soft: "0 20px 60px rgba(0,0,0,0.06)",
          lift: "0 30px 70px rgba(0,0,0,0.10)",
          glass:"0 8px 32px rgba(0,0,0,0.08)"
        }
      }
    }
  }
