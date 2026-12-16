/**
 * Column-zero comment: this starts at the left edge of the code surface.
 * Compare the gutter background and the indentation guides below.
 */
function generateUserId(): Readonly<{ status: string; message: string; id: string }> {
  /**
   * Nested comment: this block starts one indentation level in.
   * The guide should make its position easy to follow.
   */
  const status = "issued";
  const details = { status, previous: "pending" };
  const message = `status=${status}; previous status=${details.previous}`;

  // Select one complete status word. Other matches are references, not cursors.
  return Object.freeze({
    status,
    message,
    id: String(Date.now()),
  });
}

export { generateUserId };
