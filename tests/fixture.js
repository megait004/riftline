// Bundled only into the local file:// simulation harness, never the Worker.
// Static hit-test targets have no AI or network session.
export function installFixture(Match, Room) {
  if (location.protocol !== 'file:') return
  const original = Match.prototype.start
  Room.prototype.connect = function (dm) {
    this.id = 0
    this.host = true
    this.match = dm
    this.status = ''
    dm.initHost()
    for (let i = 1; i <= 4; i++) {
      const target = dm.add({ id: i, agent: (i - 1) % 2 })
      dm.spawn(target, dm.me.pos.clone().set(i === 1 ? -4 : i * 3, 1.63, -9))
      target.shield = 0
      target.hp = 100
    }
    dm.running = true
    dm.rank()
  }
  Match.prototype.start = function (room) {
    original.call(
      this,
      room ||
        new Room(
          'create',
          () => {},
          () => {},
        ),
    )
  }
}
