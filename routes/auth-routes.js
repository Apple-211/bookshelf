/*
 * Name: Yasmin Castro
 * Date: 12/09/2026
 * CSC 372-01
 *
 * Defines routes for GitHub login / logout.
 */

import express from 'express';
import passport from '../passport-config.js';

let router = express.Router();

router.get('/github', passport.authenticate('github'));

router.get('/github/callback', passport.authenticate('github', {
  successRedirect: '/',
  failureRedirect: '/?error=login'
}));

/**
 * Returns the currently authenticated user.
 * @param {Object} req - request object
 * @param {Object} res - response object
 */
function getCurrentUser(req, res) {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: 'Not logged in' });
  }

  res.status(200).json({
    id: req.user.id,
    username: req.user.username
  });
}

/**
 * Logs the user out of BookShelf.
 * @param {Object} req - request object
 * @param {Object} res - response object
 */
function logout(req, res) {
  req.logout(function(error) {
    if (error) {
      return res.status(500).json({ error: 'Logout failed' });
    }

    res.status(200).json({ message: 'Logged out successfully' });
  });
}

router.get('/user', getCurrentUser);
router.post('/logout', logout);

export default router;