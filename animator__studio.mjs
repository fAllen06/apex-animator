
import * as $json from "./gleam_json__gleam__json.mjs";
import * as $decode from "./gleam_stdlib__gleam__dynamic__decode.mjs";
import * as $int from "./gleam_stdlib__gleam__int.mjs";
import * as $list from "./gleam_stdlib__gleam__list.mjs";
import * as $result from "./gleam_stdlib__gleam__result.mjs";
import * as $data from "./animator__data.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  remainderInt,
  divideInt,
} from "./animator__gleam.mjs";
import * as $render from "./animator__render.mjs";
import { RenderPath } from "./animator__render.mjs";
import * as $shape from "./animator__shape.mjs";
import { Point } from "./animator__shape.mjs";

export class Settings extends $CustomType {
  constructor(symmetry, palette, finish, width, scale, grid) {
    super();
    this.symmetry = symmetry;
    this.palette = palette;
    this.finish = finish;
    this.width = width;
    this.scale = scale;
    this.grid = grid;
  }
}
export const Settings$Settings = (symmetry, palette, finish, width, scale, grid) =>
  new Settings(symmetry, palette, finish, width, scale, grid);
export const Settings$isSettings = (value) => value instanceof Settings;
export const Settings$Settings$symmetry = (value) => value.symmetry;
export const Settings$Settings$0 = (value) => value.symmetry;
export const Settings$Settings$palette = (value) => value.palette;
export const Settings$Settings$1 = (value) => value.palette;
export const Settings$Settings$finish = (value) => value.finish;
export const Settings$Settings$2 = (value) => value.finish;
export const Settings$Settings$width = (value) => value.width;
export const Settings$Settings$3 = (value) => value.width;
export const Settings$Settings$scale = (value) => value.scale;
export const Settings$Settings$4 = (value) => value.scale;
export const Settings$Settings$grid = (value) => value.grid;
export const Settings$Settings$5 = (value) => value.grid;

export const demo_source = "// Apex Circuit: Shape changes the chicane and track width.\nfn draw(shape_slider: Int) -> List(Path) {\n  let bend = 60 + shape_slider\n  let outer = [Point(-330, 220), Point(-330, -160), Point(-230, -290), Point(160, -290), Point(310, -150), Point(310, 80), Point(bend, 80), Point(bend, 220), Point(-330, 220)]\n  let inner = [Point(-270, 160), Point(-270, -140), Point(-200, -230), Point(140, -230), Point(250, -120), Point(250, 20), Point(bend - 60, 20), Point(bend - 60, 160), Point(-270, 160)]\n  let road = list.append(outline(outer, 0), outline(inner, 0))\n  let marks = [Path(Line(Point(-230, 190), Point(-90, 190)), 0, 40, 3), ..grid_marks(7)]\n  list.append(road, marks)\n}\n\nfn outline(points: List(Point), tick: Int) -> List(Path) {\n  case points {\n    [a, b, ..rest] -> [Path(Line(a, b), tick, tick + 5, 5), ..outline([b, ..rest], tick + 5)]\n    _ -> []\n  }\n}\n\nfn grid_marks(n: Int) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(Point(-330 + n * 8, 130), Point(-330 + n * 8, 153)), 35, 40, 3), ..grid_marks(n - 1)]\n    False -> []\n  }\n}\n";

export function defaults() {
  return new Settings("original", "original", "solid", 100, 100, false);
}

export function load() {
  let decoder = $decode.field(
    "symmetry",
    $decode.string,
    (symmetry) => {
      return $decode.field(
        "palette",
        $decode.string,
        (palette) => {
          return $decode.field(
            "finish",
            $decode.string,
            (finish) => {
              return $decode.field(
                "width",
                $decode.int,
                (width) => {
                  return $decode.field(
                    "scale",
                    $decode.int,
                    (scale) => {
                      return $decode.field(
                        "grid",
                        $decode.bool,
                        (grid) => {
                          return $decode.success(
                            new Settings(
                              symmetry,
                              palette,
                              finish,
                              $int.clamp(width, 25, 300),
                              $int.clamp(scale, 25, 125),
                              grid,
                            ),
                          );
                        },
                      );
                    },
                  );
                },
              );
            },
          );
        },
      );
    },
  );
  let _pipe = $data.storage_get("animator.studio.v1");
  let _pipe$1 = $result.try$(
    _pipe,
    (text) => {
      let _pipe$1 = $json.parse(text, decoder);
      return $result.replace_error(_pipe$1, undefined);
    },
  );
  return $result.unwrap(_pipe$1, defaults());
}

export function save(settings) {
  let _pipe = $json.object(
    listPrepend(
      ["symmetry", $json.string(settings.symmetry)],
      listPrepend(
        ["palette", $json.string(settings.palette)],
        listPrepend(
          ["finish", $json.string(settings.finish)],
          listPrepend(
            ["width", $json.int(settings.width)],
            listPrepend(
              ["scale", $json.int(settings.scale)],
              listPrepend(
                ["grid", $json.bool(settings.grid)],
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ),
  );
  let _pipe$1 = $json.to_string(_pipe);
  return ((_capture) => {
    return $data.storage_set("animator.studio.v1", _capture);
  })(_pipe$1);
}

function copies(symmetry) {
  if (symmetry === "mirror") {
    return 2;
  } else if (symmetry === "radial2") {
    return 2;
  } else if (symmetry === "radial4") {
    return 4;
  } else if (symmetry === "radial8") {
    return 8;
  } else {
    return 1;
  }
}

function color(palette, index) {
  let _block;
  if (palette === "apex") {
    _block = listPrepend(
      "#ff743d",
      listPrepend("#fff1df", listPrepend("#ffb54a", $List$Empty$const)),
    );
  } else if (palette === "ice") {
    _block = listPrepend(
      "#78dfff",
      listPrepend("#c3b4ff", listPrepend("#f3fbff", $List$Empty$const)),
    );
  } else if (palette === "berkeley") {
    _block = listPrepend(
      "#fdb515",
      listPrepend("#55a3ef", listPrepend("#fff0ba", $List$Empty$const)),
    );
  } else {
    _block = listPrepend("#89ddff", $List$Empty$const);
  }
  let colors = _block;
  let _pipe = colors;
  let _pipe$1 = $list.drop(_pipe, remainderInt(index, $list.length(colors)));
  let _pipe$2 = $list.first(_pipe$1);
  return $result.unwrap(_pipe$2, "#89ddff");
}

function transform_point(point, settings, copy) {
  let scale = $int.to_float(settings.scale) / 100.0;
  let x = point.x * scale;
  let y = point.y * scale;
  let $ = settings.symmetry;
  if ($ === "mirror") {
    return new Point(
      (() => {
        if (copy === 0) {
          return x;
        } else {
          return 0.0 - x;
        }
      })(),
      y,
    );
  } else {
    let rotations = listPrepend(
      [1.0, 0.0],
      listPrepend(
        [0.7071067811865476, 0.7071067811865476],
        listPrepend(
          [0.0, 1.0],
          listPrepend(
            [-0.7071067811865476, 0.7071067811865476],
            listPrepend(
              [-1.0, 0.0],
              listPrepend(
                [-0.7071067811865476, -0.7071067811865476],
                listPrepend(
                  [0.0, -1.0],
                  listPrepend(
                    [0.7071067811865476, -0.7071067811865476],
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
    let _block;
    let _pipe = rotations;
    let _pipe$1 = $list.drop(
      _pipe,
      copy * (divideInt(8, copies(settings.symmetry))),
    );
    let _pipe$2 = $list.first(_pipe$1);
    _block = $result.unwrap(_pipe$2, [1.0, 0.0]);
    let $1 = _block;
    let c = $1[0];
    let s = $1[1];
    return new Point((x * c) - (y * s), (x * s) + (y * c));
  }
}

export function apply(paths, settings) {
  let _pipe = paths;
  let _pipe$1 = $list.index_map(
    _pipe,
    (path, index) => {
      let base = $render.render_path(path, color(settings.palette, index));
      let _pipe$1 = $list.take(
        listPrepend(
          0,
          listPrepend(
            1,
            listPrepend(
              2,
              listPrepend(
                3,
                listPrepend(
                  4,
                  listPrepend(
                    5,
                    listPrepend(6, listPrepend(7, $List$Empty$const)),
                  ),
                ),
              ),
            ),
          ),
        ),
        copies(settings.symmetry),
      );
      return $list.map(
        _pipe$1,
        (copy) => {
          return new RenderPath(
            $list.map(
              base.points,
              (_capture) => { return transform_point(_capture, settings, copy); },
            ),
            ((base.thickness * $int.to_float(settings.width))) / 100.0,
            color(settings.palette, index + copy),
            base.start,
            base.end,
          );
        },
      );
    },
  );
  return $list.flatten(_pipe$1);
}

/**
 * Add a demo under an unused name, never replacing the user's saved work.
 */
export function demo_name(loop$drawings, loop$suffix) {
  while (true) {
    let drawings = loop$drawings;
    let suffix = loop$suffix;
    let _block;
    if (suffix === 0) {
      _block = "Apex Circuit";
    } else {
      _block = "Apex Circuit " + $int.to_string(suffix);
    }
    let name = _block;
    let $ = $list.key_find(drawings, name);
    if ($ instanceof Ok) {
      loop$drawings = drawings;
      loop$suffix = suffix + 1;
    } else {
      return name;
    }
  }
}
