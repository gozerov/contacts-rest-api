function normalizeContact(body) {
    return {
      username: body.username?.trim() || '',
      email: body.email?.trim() || '',
      telephone: {
        mobile: body.telephone?.mobile || '',
        home: body.telephone?.home || ''
      }
    };
  }
  
  module.exports = { normalizeContact };
  