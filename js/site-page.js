/* The site header's menus and logo motion, shared by every page that carries the header.
   A page extends SitePage and spreads this.siteVals() into its own renderVals(). */
class SitePage extends DCLogic {
  siteVals() {
    var self = this, st = this.state || {}, dd = st.dd || '', out = {};
    var hidden = !!st.logoTimerDone && !st.logoHover;
    out.logoWordOpacity = hidden ? '0' : '1';
    out.logoWordTransform = hidden ? 'translateX(-180px)' : 'translateX(0px)';
    out.logoIconTransform = hidden ? 'translateX(325px)' : 'translateX(0px)';
    out.logoIconLeft = hidden ? '32.8%' : '0%';
    out.logoEnter = function () { clearTimeout(self.logoLeaveTimer); self.setState({ logoHover: true }); };
    out.logoLeave = function () { clearTimeout(self.logoLeaveTimer); self.logoLeaveTimer = setTimeout(function () { self.setState({ logoHover: false }); }, 3000); };
    ['About', 'Serve', 'Collections', 'News'].forEach(function (k) {
      out['dd' + k + 'Shown'] = dd === k;
      out['dd' + k + 'Expanded'] = dd === k ? 'true' : 'false';
      out['dd' + k + 'Open'] = function () { self.setState({ dd: k }); };
      out['dd' + k + 'Toggle'] = function () { self.setState({ dd: dd === k ? '' : k }); };
    });
    out.ddClose = function () { self.setState({ dd: '' }); };
    out.heroScrim = 'linear-gradient(180deg, rgba(22, 29, 48, 0.55) 0%, rgba(22, 29, 48, 0.55) 55%, rgba(22, 29, 48, 0.75) 100%)';
    return out;
  }
  componentDidMount() {
    var self = this;
    this.logoTimer = setTimeout(function () { self.setState({ logoTimerDone: true }); }, 7000);
  }
  componentWillUnmount() { clearTimeout(this.logoTimer); clearTimeout(this.logoLeaveTimer); }
}
