/* Face shape from the 468 face-mesh points. Thresholds are a first guess; tune them on the 5-adult test. */
(function (root) {
  function d(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function measure(m) {
    var width = d(m[234], m[454]), length = d(m[10], m[152]), jaw = d(m[172], m[397]);
    var turn = Math.abs(d(m[1], m[234]) - d(m[1], m[454])) / width;
    var tilt = Math.abs(Math.atan2(m[263][1] - m[33][1], m[263][0] - m[33][0])) * 180 / Math.PI;
    var nod = Math.atan2((m[152][2] || 0) - (m[10][2] || 0), m[152][1] - m[10][1]) * 180 / Math.PI;   // chin up or down
    return { long: length / width, jaw: jaw / width, width: width, turn: turn, tilt: tilt, nod: nod };
  }
  function shape(r) {
    if (r.long >= 1.0 && r.long < 1.25) return r.jaw >= 0.82 ? 'square' : 'round';
    if (r.long >= 1.25 && r.long <= 1.55 && r.jaw < 0.82) return 'oval';
    return 'unclear';
  }
  function read(faces, imageWidth) {
    if (!faces || faces.length === 0) return { retake: 'चेहरा नहीं दिखा। सामने से, अच्छी रोशनी में फोटो लें।' };
    if (faces.length > 1) return { retake: 'फोटो में सिर्फ़ एक चेहरा रखें।' };
    var m = faces[0].mesh;
    if (!m || m.length < 468) return { retake: 'चेहरा साफ़ नहीं है। फोटो दोबारा लें।' };
    var r = measure(m);
    if (r.width < imageWidth * 0.25) return { retake: 'थोड़ा पास से फोटो लें।' };
    if (r.turn > 0.12 || r.tilt > 10 || Math.abs(r.nod) > 15) return { retake: 'चेहरा सीधा और सामने रखें, फिर फोटो लें।' };
    return { shape: shape(r), ratios: r };
  }
  var api = { measure: measure, shape: shape, read: read };
  if (typeof module !== 'undefined') module.exports = api; else root.nlShape = api;
})(this);
