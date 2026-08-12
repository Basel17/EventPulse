/**
 * @swagger
 * tags:
 *   - name: Auth
 *   - name: Events
 *   - name: Registrations
 *   - name: Announcements
 */

/**
 * @swagger
 * /health:
 *   get:
 *     tags: [Events]
 *     summary: Health check
 *     responses:
 *       200:
 *         description: Server and database state
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register attendee
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Register'
 *     responses:
 *       201:
 *         description: User created
 *       400:
 *         description: Duplicate email
 *       422:
 *         description: Validation error
 */

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Login'
 *     responses:
 *       200:
 *         description: JWT returned
 *       401:
 *         description: Invalid credentials
 */

/**
 * @swagger
 * /api/events:
 *   get:
 *     tags: [Events]
 *     summary: List events with filters, pagination, sorting and search
 *     parameters:
 *       - in: query
 *         name: category
 *         schema: { type: string }
 *       - in: query
 *         name: city
 *         schema: { type: string }
 *       - in: query
 *         name: startDate
 *         schema: { type: string, format: date }
 *       - in: query
 *         name: endDate
 *         schema: { type: string, format: date }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10 }
 *       - in: query
 *         name: sort
 *         schema: { type: string, enum: [date, registrations, popularity] }
 *       - in: query
 *         name: order
 *         schema: { type: string, enum: [asc, desc] }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Event list
 *   post:
 *     tags: [Events]
 *     security: [{ bearerAuth: [] }]
 *     summary: Create event (admin)
 *     responses:
 *       201:
 *         description: Event created
 */

/**
 * @swagger
 * /api/events/{id}:
 *   get:
 *     tags: [Events]
 *     summary: Get one event
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Event
 *       404:
 *         description: Not found
 *   patch:
 *     tags: [Events]
 *     security: [{ bearerAuth: [] }]
 *     summary: Update event (admin)
 *     responses:
 *       200:
 *         description: Event updated
 *   delete:
 *     tags: [Events]
 *     security: [{ bearerAuth: [] }]
 *     summary: Delete event (admin)
 *     responses:
 *       200:
 *         description: Event deleted
 */

/**
 * @swagger
 * /api/registrations/events/{eventId}:
 *   post:
 *     tags: [Registrations]
 *     security: [{ bearerAuth: [] }]
 *     summary: Register for event
 *     responses:
 *       201:
 *         description: Registration created
 *       400:
 *         description: Full or duplicate registration
 */

/**
 * @swagger
 * /api/registrations/me:
 *   get:
 *     tags: [Registrations]
 *     security: [{ bearerAuth: [] }]
 *     summary: Get current user's registrations
 *     responses:
 *       200:
 *         description: Registrations
 */

/**
 * @swagger
 * /api/registrations/{id}:
 *   delete:
 *     tags: [Registrations]
 *     security: [{ bearerAuth: [] }]
 *     summary: Cancel current user's registration
 *     responses:
 *       200:
 *         description: Cancelled
 */

/**
 * @swagger
 * /api/events/{eventId}/announcements:
 *   get:
 *     tags: [Announcements]
 *     security: [{ bearerAuth: [] }]
 *     summary: Get announcement history
 *     responses:
 *       200:
 *         description: Announcement history
 *   post:
 *     tags: [Announcements]
 *     security: [{ bearerAuth: [] }]
 *     summary: Broadcast announcement (admin)
 *     responses:
 *       201:
 *         description: Announcement created and emitted
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Register:
 *       type: object
 *       required: [name, email, password]
 *       properties:
 *         name: { type: string }
 *         email: { type: string, format: email }
 *         password: { type: string, minLength: 6 }
 *     Login:
 *       type: object
 *       required: [email, password]
 *       properties:
 *         email: { type: string, format: email }
 *         password: { type: string }
 */
