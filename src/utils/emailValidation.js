const dns = require("dns");

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "mailinator.com",
  "tempmail.com",
  "temp-mail.org",
  "guerrillamail.com",
  "guerrillamailblock.com",
  "10minutemail.com",
  "yopmail.com",
  "throwaway.email",
  "trashmail.com",
  "fakeinbox.com",
  "getnada.com",
  "sharklasers.com",
  "dispostable.com",
  "mohmal.com",
  "emailondeck.com",
  "maildrop.cc",
  "mintemail.com",
  "mytemp.email",
  "example.com",
  "example.org",
  "example.net",
  "test.com",
  "testing.com",
  "fake.com",
  "dummy.com",
  "abc.com",
  "xyz.com",
  "localhost",
  "invalid",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const resolveMxWithTimeout = (domain, timeoutMs = 4000) =>
  Promise.race([
    dns.promises.resolveMx(domain),
    new Promise((_, reject) =>
      setTimeout(() => reject(Object.assign(new Error("DNS lookup timeout"), { code: "ETIMEOUT" })), timeoutMs)
    ),
  ]);

/**
 * Validates that an email address is syntactically valid, not from a disposable/fake domain,
 * and that its domain has valid DNS MX records capable of receiving real emails.
 * Throws an Error with statusCode = 400 if invalid.
 */
const assertRealEmail = async (rawEmail) => {
  const email = String(rawEmail || "").trim().toLowerCase();

  if (!email || !EMAIL_REGEX.test(email)) {
    const err = new Error("Please enter a valid email address.");
    err.statusCode = 400;
    throw err;
  }

  const parts = email.split("@");
  const domain = parts[1];

  if (!domain || DISPOSABLE_EMAIL_DOMAINS.has(domain)) {
    const err = new Error(
      "Temporary, disposable, or fake email addresses are not allowed. Please use a real email address."
    );
    err.statusCode = 400;
    throw err;
  }

  try {
    const mxRecords = await resolveMxWithTimeout(domain);
    if (!Array.isArray(mxRecords) || mxRecords.length === 0) {
      const err = new Error(
        "Please enter a real email address. This email domain cannot receive emails."
      );
      err.statusCode = 400;
      throw err;
    }
  } catch (dnsErr) {
    if (dnsErr.statusCode === 400) {
      throw dnsErr;
    }
    // Reject definitively non-existent domains
    if (
      dnsErr.code === "ENOTFOUND" ||
      dnsErr.code === "ENODATA" ||
      dnsErr.code === "ENOTIMP"
    ) {
      const err = new Error(
        "Please enter a real email address. This email domain does not exist or cannot receive emails."
      );
      err.statusCode = 400;
      throw err;
    }
    // For transient network/DNS timeouts (ETIMEOUT/EAI_AGAIN), log and allow syntax-valid non-disposable email
    console.warn(`MX lookup skipped for ${domain}: ${dnsErr.code || dnsErr.message}`);
  }

  return email;
};

module.exports = {
  assertRealEmail,
  DISPOSABLE_EMAIL_DOMAINS,
};
