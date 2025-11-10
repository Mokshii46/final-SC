import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-1a5138cd/health", (c) => {
  return c.json({ status: "ok" });
});

// ========== MEMBERS ROUTES ==========
app.get("/make-server-1a5138cd/members", async (c) => {
  try {
    const members = await kv.getByPrefix("member:");
    return c.json({ success: true, data: members });
  } catch (error) {
    console.error("Error fetching members:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.get("/make-server-1a5138cd/members/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const member = await kv.get(`member:${id}`);
    if (!member) {
      return c.json({ success: false, error: "Member not found" }, 404);
    }
    return c.json({ success: true, data: member });
  } catch (error) {
    console.error("Error fetching member:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-1a5138cd/members", async (c) => {
  try {
    const member = await c.req.json();
    await kv.set(`member:${member.id}`, member);
    return c.json({ success: true, data: member });
  } catch (error) {
    console.error("Error creating member:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.put("/make-server-1a5138cd/members/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(`member:${id}`);
    if (!existing) {
      return c.json({ success: false, error: "Member not found" }, 404);
    }
    const updated = { ...existing, ...updates };
    await kv.set(`member:${id}`, updated);
    return c.json({ success: true, data: updated });
  } catch (error) {
    console.error("Error updating member:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.delete("/make-server-1a5138cd/members/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`member:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting member:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ========== EVENTS ROUTES ==========
app.get("/make-server-1a5138cd/events", async (c) => {
  try {
    const events = await kv.getByPrefix("event:");
    return c.json({ success: true, data: events });
  } catch (error) {
    console.error("Error fetching events:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-1a5138cd/events", async (c) => {
  try {
    const event = await c.req.json();
    await kv.set(`event:${event.id}`, event);
    return c.json({ success: true, data: event });
  } catch (error) {
    console.error("Error creating event:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.put("/make-server-1a5138cd/events/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(`event:${id}`);
    if (!existing) {
      return c.json({ success: false, error: "Event not found" }, 404);
    }
    const updated = { ...existing, ...updates };
    await kv.set(`event:${id}`, updated);
    return c.json({ success: true, data: updated });
  } catch (error) {
    console.error("Error updating event:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.delete("/make-server-1a5138cd/events/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`event:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting event:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ========== EVENT REGISTRATIONS ROUTES ==========
app.get("/make-server-1a5138cd/registrations", async (c) => {
  try {
    const registrations = await kv.getByPrefix("registration:");
    return c.json({ success: true, data: registrations });
  } catch (error) {
    console.error("Error fetching registrations:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-1a5138cd/registrations", async (c) => {
  try {
    const registration = await c.req.json();
    const key = `registration:${registration.eventId}:${registration.userId}`;
    await kv.set(key, registration);
    return c.json({ success: true, data: registration });
  } catch (error) {
    console.error("Error creating registration:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.delete("/make-server-1a5138cd/registrations/:eventId/:userId", async (c) => {
  try {
    const eventId = c.req.param("eventId");
    const userId = c.req.param("userId");
    await kv.del(`registration:${eventId}:${userId}`);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting registration:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ========== FACILITIES ROUTES ==========
app.get("/make-server-1a5138cd/facilities", async (c) => {
  try {
    const facilities = await kv.getByPrefix("facility:");
    return c.json({ success: true, data: facilities });
  } catch (error) {
    console.error("Error fetching facilities:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-1a5138cd/facilities", async (c) => {
  try {
    const facility = await c.req.json();
    await kv.set(`facility:${facility.id}`, facility);
    return c.json({ success: true, data: facility });
  } catch (error) {
    console.error("Error creating facility:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.put("/make-server-1a5138cd/facilities/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(`facility:${id}`);
    if (!existing) {
      return c.json({ success: false, error: "Facility not found" }, 404);
    }
    const updated = { ...existing, ...updates };
    await kv.set(`facility:${id}`, updated);
    return c.json({ success: true, data: updated });
  } catch (error) {
    console.error("Error updating facility:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.delete("/make-server-1a5138cd/facilities/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`facility:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting facility:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ========== BOOKINGS ROUTES ==========
app.get("/make-server-1a5138cd/bookings", async (c) => {
  try {
    const bookings = await kv.getByPrefix("booking:");
    return c.json({ success: true, data: bookings });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-1a5138cd/bookings", async (c) => {
  try {
    const booking = await c.req.json();
    await kv.set(`booking:${booking.id}`, booking);
    return c.json({ success: true, data: booking });
  } catch (error) {
    console.error("Error creating booking:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.put("/make-server-1a5138cd/bookings/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(`booking:${id}`);
    if (!existing) {
      return c.json({ success: false, error: "Booking not found" }, 404);
    }
    const updated = { ...existing, ...updates };
    await kv.set(`booking:${id}`, updated);
    return c.json({ success: true, data: updated });
  } catch (error) {
    console.error("Error updating booking:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.delete("/make-server-1a5138cd/bookings/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`booking:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting booking:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ========== TRANSACTIONS ROUTES ==========
app.get("/make-server-1a5138cd/transactions", async (c) => {
  try {
    const transactions = await kv.getByPrefix("transaction:");
    return c.json({ success: true, data: transactions });
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-1a5138cd/transactions", async (c) => {
  try {
    const transaction = await c.req.json();
    await kv.set(`transaction:${transaction.id}`, transaction);
    return c.json({ success: true, data: transaction });
  } catch (error) {
    console.error("Error creating transaction:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.delete("/make-server-1a5138cd/transactions/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`transaction:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting transaction:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ========== MESSAGES ROUTES ==========
app.get("/make-server-1a5138cd/messages", async (c) => {
  try {
    const messages = await kv.getByPrefix("message:");
    return c.json({ success: true, data: messages });
  } catch (error) {
    console.error("Error fetching messages:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-1a5138cd/messages", async (c) => {
  try {
    const message = await c.req.json();
    await kv.set(`message:${message.id}`, message);
    return c.json({ success: true, data: message });
  } catch (error) {
    console.error("Error creating message:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ========== ANNOUNCEMENTS ROUTES ==========
app.get("/make-server-1a5138cd/announcements", async (c) => {
  try {
    const announcements = await kv.getByPrefix("announcement:");
    return c.json({ success: true, data: announcements });
  } catch (error) {
    console.error("Error fetching announcements:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-1a5138cd/announcements", async (c) => {
  try {
    const announcement = await c.req.json();
    await kv.set(`announcement:${announcement.id}`, announcement);
    return c.json({ success: true, data: announcement });
  } catch (error) {
    console.error("Error creating announcement:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.delete("/make-server-1a5138cd/announcements/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`announcement:${id}`);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting announcement:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ========== MAINTENANCE ROUTES ==========
app.get("/make-server-1a5138cd/maintenance", async (c) => {
  try {
    const maintenance = await kv.getByPrefix("maintenance:");
    return c.json({ success: true, data: maintenance });
  } catch (error) {
    console.error("Error fetching maintenance requests:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.post("/make-server-1a5138cd/maintenance", async (c) => {
  try {
    const request = await c.req.json();
    await kv.set(`maintenance:${request.id}`, request);
    return c.json({ success: true, data: request });
  } catch (error) {
    console.error("Error creating maintenance request:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.put("/make-server-1a5138cd/maintenance/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(`maintenance:${id}`);
    if (!existing) {
      return c.json({ success: false, error: "Maintenance request not found" }, 404);
    }
    const updated = { ...existing, ...updates };
    await kv.set(`maintenance:${id}`, updated);
    return c.json({ success: true, data: updated });
  } catch (error) {
    console.error("Error updating maintenance request:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ========== SETTINGS ROUTES ==========
app.get("/make-server-1a5138cd/settings", async (c) => {
  try {
    const settings = await kv.get("settings:club");
    return c.json({ success: true, data: settings || {} });
  } catch (error) {
    console.error("Error fetching settings:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

app.put("/make-server-1a5138cd/settings", async (c) => {
  try {
    const settings = await c.req.json();
    await kv.set("settings:club", settings);
    return c.json({ success: true, data: settings });
  } catch (error) {
    console.error("Error updating settings:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

Deno.serve(app.fetch);