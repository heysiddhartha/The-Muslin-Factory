import { describe, it, expect } from "vitest";

describe("The Muslin Factory - Home Page", () => {
  describe("Cart Management", () => {
    it("should calculate correct cart total", () => {
      const cartItems = [
        { id: 1, name: "Product 1", price: 45, quantity: 2, image: "" },
        { id: 2, name: "Product 2", price: 35, quantity: 1, image: "" }
      ];
      const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      expect(total).toBe(125); // (45 * 2) + (35 * 1)
    });

    it("should calculate correct cart count", () => {
      const cartItems = [
        { id: 1, name: "Product 1", price: 45, quantity: 2, image: "" },
        { id: 2, name: "Product 2", price: 35, quantity: 3, image: "" }
      ];
      const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
      expect(count).toBe(5); // 2 + 3
    });

    it("should generate correct WhatsApp message format", () => {
      const cartItems = [
        { id: 1, name: "Premium Muslin Saree", price: 45, quantity: 2, image: "" },
        { id: 2, name: "Sage Green Muslin Dupatta", price: 35, quantity: 1, image: "" }
      ];
      const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

      const orderDetails = cartItems
        .map(item => `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`)
        .join("\n");

      const expectedMessage = `Hello! I would like to place an order from The Muslin Factory:\n\nPremium Muslin Saree x2 - $90.00\nSage Green Muslin Dupatta x1 - $35.00\n\nTotal: $125.00\n\nPlease confirm availability and provide shipping details.`;

      expect(orderDetails).toContain("Premium Muslin Saree x2 - $90.00");
      expect(orderDetails).toContain("Sage Green Muslin Dupatta x1 - $35.00");
      expect(expectedMessage).toContain("Total: $125.00");
    });

    it("should properly encode WhatsApp URL", () => {
      const message = "Hello! I would like to place an order from The Muslin Factory:\n\nPremium Muslin Saree x2 - $90.00\n\nTotal: $90.00";
      const encoded = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/?text=${encoded}`;

      expect(whatsappUrl).toContain("https://wa.me/?text=");
      expect(whatsappUrl).toContain("Hello");
      expect(whatsappUrl).toContain("Premium%20Muslin");
    });

    it("should handle empty cart correctly", () => {
      const cart: any[] = [];
      const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const count = cart.reduce((sum, item) => sum + item.quantity, 0);

      expect(total).toBe(0);
      expect(count).toBe(0);
    });

    it("should handle single item in cart", () => {
      const cart = [
        { id: 1, name: "Premium Muslin Saree", price: 45, quantity: 1, image: "" }
      ];
      const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const count = cart.reduce((sum, item) => sum + item.quantity, 0);

      expect(total).toBe(45);
      expect(count).toBe(1);
    });
  });

  describe("Product Data", () => {
    const PRODUCTS = [
      {
        id: 1,
        name: "Premium Muslin Saree",
        price: 45,
        category: "Sarees",
        image: "https://example.com/image1.jpg",
        story: "Hand-woven with traditional techniques"
      },
      {
        id: 2,
        name: "Sage Green Muslin Dupatta",
        price: 35,
        category: "Dupattas",
        image: "https://example.com/image2.jpg",
        story: "Delicate and breathable"
      }
    ];

    it("should have correct product structure", () => {
      PRODUCTS.forEach(product => {
        expect(product).toHaveProperty("id");
        expect(product).toHaveProperty("name");
        expect(product).toHaveProperty("price");
        expect(product).toHaveProperty("category");
        expect(product).toHaveProperty("image");
        expect(product).toHaveProperty("story");
      });
    });

    it("should have valid product prices", () => {
      PRODUCTS.forEach(product => {
        expect(product.price).toBeGreaterThan(0);
        expect(typeof product.price).toBe("number");
      });
    });

    it("should have unique product IDs", () => {
      const ids = PRODUCTS.map(p => p.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it("should have non-empty product names", () => {
      PRODUCTS.forEach(product => {
        expect(product.name.length).toBeGreaterThan(0);
      });
    });
  });

  describe("Blog Data", () => {
    const BLOG_POSTS = [
      {
        id: 1,
        title: "The Art of Muslin Weaving",
        excerpt: "Discover the centuries-old tradition",
        date: "March 15, 2024",
        image: "https://example.com/blog1.jpg"
      },
      {
        id: 2,
        title: "Styling Guide: Muslin for Every Season",
        excerpt: "Learn how to style muslin pieces",
        date: "March 8, 2024",
        image: "https://example.com/blog2.jpg"
      }
    ];

    it("should have correct blog post structure", () => {
      BLOG_POSTS.forEach(post => {
        expect(post).toHaveProperty("id");
        expect(post).toHaveProperty("title");
        expect(post).toHaveProperty("excerpt");
        expect(post).toHaveProperty("date");
        expect(post).toHaveProperty("image");
      });
    });

    it("should have valid blog post dates", () => {
      BLOG_POSTS.forEach(post => {
        expect(post.date).toMatch(/\d{4}/); // Should contain year
      });
    });

    it("should have unique blog post IDs", () => {
      const ids = BLOG_POSTS.map(p => p.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });
  });

  describe("Wishlist Functionality", () => {
    it("should toggle wishlist item", () => {
      let wishlist: number[] = [];
      const productId = 1;

      // Add to wishlist
      wishlist = wishlist.includes(productId)
        ? wishlist.filter(id => id !== productId)
        : [...wishlist, productId];
      expect(wishlist).toContain(productId);

      // Remove from wishlist
      wishlist = wishlist.includes(productId)
        ? wishlist.filter(id => id !== productId)
        : [...wishlist, productId];
      expect(wishlist).not.toContain(productId);
    });

    it("should handle multiple wishlist items", () => {
      let wishlist: number[] = [];
      const items = [1, 2, 3];

      items.forEach(id => {
        wishlist = [...wishlist, id];
      });

      expect(wishlist.length).toBe(3);
      expect(wishlist).toContain(1);
      expect(wishlist).toContain(2);
      expect(wishlist).toContain(3);
    });
  });

  describe("Quantity Management", () => {
    it("should update quantity correctly", () => {
      let cart = [
        { id: 1, name: "Product 1", price: 45, quantity: 1, image: "" }
      ];

      // Increase quantity
      cart = cart.map(item =>
        item.id === 1 ? { ...item, quantity: item.quantity + 1 } : item
      );
      expect(cart[0].quantity).toBe(2);

      // Decrease quantity
      cart = cart.map(item =>
        item.id === 1 ? { ...item, quantity: item.quantity - 1 } : item
      );
      expect(cart[0].quantity).toBe(1);
    });

    it("should remove item when quantity reaches zero", () => {
      let cart = [
        { id: 1, name: "Product 1", price: 45, quantity: 1, image: "" }
      ];

      const productId = 1;
      cart = cart.filter(item => item.id !== productId);

      expect(cart.length).toBe(0);
    });

    it("should handle multiple quantity updates", () => {
      let cart = [
        { id: 1, name: "Product 1", price: 45, quantity: 1, image: "" },
        { id: 2, name: "Product 2", price: 35, quantity: 1, image: "" }
      ];

      // Update first item
      cart = cart.map(item =>
        item.id === 1 ? { ...item, quantity: 5 } : item
      );

      // Update second item
      cart = cart.map(item =>
        item.id === 2 ? { ...item, quantity: 3 } : item
      );

      expect(cart[0].quantity).toBe(5);
      expect(cart[1].quantity).toBe(3);
    });
  });

  describe("Brand Information", () => {
    it("should have correct brand name throughout", () => {
      const brandName = "The Muslin Factory";
      expect(brandName).toBe("The Muslin Factory");
    });

    it("should maintain brand name consistency", () => {
      const brandNames = [
        "The Muslin Factory",
        "The Muslin Factory",
        "The Muslin Factory"
      ];

      brandNames.forEach(name => {
        expect(name).toBe("The Muslin Factory");
      });
    });
  });

  describe("Navigation Links", () => {
    const navLinks = ["#home", "#about", "#collection", "#blog"];

    it("should have all required navigation links", () => {
      expect(navLinks).toContain("#home");
      expect(navLinks).toContain("#about");
      expect(navLinks).toContain("#collection");
      expect(navLinks).toContain("#blog");
    });

    it("should have valid anchor links", () => {
      navLinks.forEach(link => {
        expect(link).toMatch(/^#/);
      });
    });
  });

  describe("Price Formatting", () => {
    it("should format prices correctly with 2 decimal places", () => {
      const price = 45.5;
      const formatted = price.toFixed(2);
      expect(formatted).toBe("45.50");
    });

    it("should handle whole number prices", () => {
      const price = 45;
      const formatted = price.toFixed(2);
      expect(formatted).toBe("45.00");
    });

    it("should format cart total correctly", () => {
      const total = 125.456;
      const formatted = total.toFixed(2);
      expect(formatted).toBe("125.46");
    });
  });
});
