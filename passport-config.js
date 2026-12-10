/*
 * Name: Yasmin Castro
 * Date: 12/09/2026
 * CSC 372-01
 *
 * Configures GitHub authentication using Passport
 */

import passport from 'passport';
import { Strategy as GitHubStrategy } from 'passport-github2';
import { findOrCreateUser, getUserById } from './models/user-model.js';

/**
 * Finds / creates a user after GitHub authentication.
 * @param {string} accessToken - The GitHub access token
 * @param {string} refreshToken - The GitHub refresh token
 * @param {Object} profile - The user's GitHub profile
 * @param {Function} done - Passport callback
 */
async function verifyUser(accessToken, refreshToken, profile, done) {
  try {
    let user = await findOrCreateUser(profile.id, profile.username);
    done(null, user);
  } catch (error) {
    done(error);
  }
}

passport.use(new GitHubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  callbackURL: process.env.GITHUB_CALLBACK_URL,
  state: true
}, verifyUser));

/**
 * Stores the user's ID in the session.
 * @param {Object} user - The authenticated user.
 * @param {Function} done - The Passport callback.
 */
function serializeUser(user, done) {
  done(null, user.id);
}

/**
 * Retrieves the user from the database using their session ID.
 * @param {number} id - The user's database ID.
 * @param {Function} done - The Passport callback.
 */
async function deserializeUser(id, done) {
  try {
    let user = await getUserById(id);
    done(null, user || false);
  } catch (error) {
    done(error);
  }
}

passport.serializeUser(serializeUser);
passport.deserializeUser(deserializeUser);

export default passport;