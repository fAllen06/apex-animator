
import * as $float from "./gleam_stdlib__gleam__float.mjs";
import * as $int from "./gleam_stdlib__gleam__int.mjs";
import * as $list from "./gleam_stdlib__gleam__list.mjs";
import * as $result from "./gleam_stdlib__gleam__result.mjs";
import * as $string from "./gleam_stdlib__gleam__string.mjs";
import * as $lustre from "./lustre__lustre.mjs";
import * as $attr from "./lustre__lustre__attribute.mjs";
import * as $effect from "./lustre__lustre__effect.mjs";
import * as $element from "./lustre__lustre__element.mjs";
import * as $html from "./lustre__lustre__element__html.mjs";
import * as $keyed from "./lustre__lustre__element__keyed.mjs";
import * as $event from "./lustre__lustre__event.mjs";
import * as $builtins from "./animator__builtins.mjs";
import * as $data from "./animator__data.mjs";
import * as $drawing from "./animator__drawing.mjs";
import * as $editor from "./animator__editor.mjs";
import * as $errors from "./animator__errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./animator__gleam.mjs";
import * as $parser from "./animator__parser.mjs";
import * as $render from "./animator__render.mjs";
import * as $shape from "./animator__shape.mjs";
import * as $studio from "./animator__studio.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, library, shape_slider, speed, notice, library_revision, style) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.library = library;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.notice = notice;
    this.library_revision = library_revision;
    this.style = style;
  }
}
export const Model$Model = (source, code_open, output, library, shape_slider, speed, notice, library_revision, style) =>
  new Model(source,
  code_open,
  output,
  library,
  shape_slider,
  speed,
  notice,
  library_revision,
  style);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$library = (value) => value.library;
export const Model$Model$3 = (value) => value.library;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$4 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;
export const Model$Model$notice = (value) => value.notice;
export const Model$Model$6 = (value) => value.notice;
export const Model$Model$library_revision = (value) => value.library_revision;
export const Model$Model$7 = (value) => value.library_revision;
export const Model$Model$style = (value) => value.style;
export const Model$Model$8 = (value) => value.style;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawing extends $CustomType {}
export const Msg$NewDrawing$const = new NewDrawing();
export const Msg$NewDrawing = () => Msg$NewDrawing$const;
export const Msg$isNewDrawing = (value) => value instanceof NewDrawing;

export class NamedDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NamedDrawing = ($0) => new NamedDrawing($0);
export const Msg$isNamedDrawing = (value) => value instanceof NamedDrawing;
export const Msg$NamedDrawing$0 = (value) => value[0];

export class Reset extends $CustomType {}
export const Msg$Reset$const = new Reset();
export const Msg$Reset = () => Msg$Reset$const;
export const Msg$isReset = (value) => value instanceof Reset;

export class SetSymmetry extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSymmetry = ($0) => new SetSymmetry($0);
export const Msg$isSetSymmetry = (value) => value instanceof SetSymmetry;
export const Msg$SetSymmetry$0 = (value) => value[0];

export class SetPalette extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetPalette = ($0) => new SetPalette($0);
export const Msg$isSetPalette = (value) => value instanceof SetPalette;
export const Msg$SetPalette$0 = (value) => value[0];

export class SetFinish extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetFinish = ($0) => new SetFinish($0);
export const Msg$isSetFinish = (value) => value instanceof SetFinish;
export const Msg$SetFinish$0 = (value) => value[0];

export class SetWidth extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetWidth = ($0) => new SetWidth($0);
export const Msg$isSetWidth = (value) => value instanceof SetWidth;
export const Msg$SetWidth$0 = (value) => value[0];

export class SetScale extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetScale = ($0) => new SetScale($0);
export const Msg$isSetScale = (value) => value instanceof SetScale;
export const Msg$SetScale$0 = (value) => value[0];

export class ToggleGrid extends $CustomType {}
export const Msg$ToggleGrid$const = new ToggleGrid();
export const Msg$ToggleGrid = () => Msg$ToggleGrid$const;
export const Msg$isToggleGrid = (value) => value instanceof ToggleGrid;

export class ResetStyle extends $CustomType {}
export const Msg$ResetStyle$const = new ResetStyle();
export const Msg$ResetStyle = () => Msg$ResetStyle$const;
export const Msg$isResetStyle = (value) => value instanceof ResetStyle;

export class LoadCircuit extends $CustomType {}
export const Msg$LoadCircuit$const = new LoadCircuit();
export const Msg$LoadCircuit = () => Msg$LoadCircuit$const;
export const Msg$isLoadCircuit = (value) => value instanceof LoadCircuit;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

export const public_url = "https://fallen06.github.io/apex-animator/";

export const include_app_in_gallery = false;

export const video_url = "";

export const include_video_in_gallery = false;

function save_library(library) {
  return $effect.from((_) => { return $data.save(library); });
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

/**
 * Keep the canvas mounted even on errors, but remove all old paths.
 * 
 * @ignore
 */
function redraw(model, restart) {
  let _block;
  let $1 = run_source(model.shape_slider, model.source);
  if ($1 instanceof Ok) {
    let paths = $1[0];
    _block = [$studio.apply(paths, model.style), ""];
  } else {
    let message = $1[0];
    _block = [$List$Empty$const, message];
  }
  let $ = _block;
  let paths = $[0];
  let output = $[1];
  return [
    new Model(
      model.source,
      model.code_open,
      output,
      model.library,
      model.shape_slider,
      model.speed,
      model.notice,
      model.library_revision,
      model.style,
    ),
    $effect.from(
      (_) => {
        $render.set_finish(model.style.finish);
        $render.set_drawing(paths);
        if (restart) {
          return $render.reset_clock();
        } else {
          return undefined;
        }
      },
    ),
  ];
}

export function init(_) {
  let library = $data.load();
  let source = $data.source(library);
  let model = new Model(
    source,
    true,
    "",
    library,
    10,
    1.0,
    "",
    0,
    $studio.load(),
  );
  let $ = redraw(model, true);
  let model$1 = $[0];
  let draw_effect = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          save_library(library),
          listPrepend(
            $effect.from((_) => { return $render.set_speed(1.0); }),
            listPrepend(draw_effect, $List$Empty$const),
          ),
        ),
      ),
    ),
  ];
}

function open_drawing(model, library) {
  let source = $data.source(library);
  let $ = redraw(
    new Model(
      source,
      model.code_open,
      model.output,
      library,
      model.shape_slider,
      model.speed,
      "",
      model.library_revision,
      model.style,
    ),
    true,
  );
  let model$1 = $[0];
  let draw_effect = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          save_library(library),
          listPrepend(draw_effect, $List$Empty$const),
        ),
      ),
    ),
  ];
}

function update_style(model, style) {
  let $ = redraw(
    new Model(
      model.source,
      model.code_open,
      model.output,
      model.library,
      model.shape_slider,
      model.speed,
      model.notice,
      model.library_revision,
      style,
    ),
    false,
  );
  let model$1 = $[0];
  let draw_effect = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        draw_effect,
        listPrepend(
          $effect.from((_) => { return $studio.save(style); }),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

export function update(loop$model, loop$msg) {
  while (true) {
    let model = loop$model;
    let msg = loop$msg;
    if (msg instanceof SetCode) {
      let text = msg[0];
      let library = $data.set_source(model.library, text);
      let $ = redraw(
        new Model(
          text,
          model.code_open,
          model.output,
          library,
          model.shape_slider,
          model.speed,
          model.notice,
          model.library_revision,
          model.style,
        ),
        true,
      );
      let model$1 = $[0];
      let draw_effect = $[1];
      return [
        model$1,
        $effect.batch(
          listPrepend(
            save_library(library),
            listPrepend(draw_effect, $List$Empty$const),
          ),
        ),
      ];
    } else if (msg instanceof ToggleCode) {
      return [
        new Model(
          model.source,
          !model.code_open,
          model.output,
          model.library,
          model.shape_slider,
          model.speed,
          model.notice,
          model.library_revision,
          model.style,
        ),
        $effect.none(),
      ];
    } else if (msg instanceof SetShape) {
      let value = msg[0];
      let _block;
      let _pipe = $int.parse(value);
      _block = $result.unwrap(_pipe, model.shape_slider);
      let value$1 = _block;
      return redraw(
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.library,
          $int.clamp(value$1, 0, 100),
          model.speed,
          model.notice,
          model.library_revision,
          model.style,
        ),
        false,
      );
    } else if (msg instanceof SetSpeed) {
      let value = msg[0];
      let _block;
      let $ = $float.parse(value);
      if ($ instanceof Ok) {
        let rate = $[0];
        _block = rate;
      } else {
        let _pipe = $int.parse(value);
        let _pipe$1 = $result.map(_pipe, $int.to_float);
        _block = $result.unwrap(_pipe$1, model.speed);
      }
      let rate = _block;
      let rate$1 = $float.clamp(rate, -3.0, 3.0);
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.library,
          model.shape_slider,
          rate$1,
          model.notice,
          model.library_revision,
          model.style,
        ),
        $effect.from((_) => { return $render.set_speed(rate$1); }),
      ];
    } else if (msg instanceof SelectDrawing) {
      let name = msg[0];
      if (name === "") {
        loop$model = model;
        loop$msg = Msg$NewDrawing$const;
      } else {
        let $ = $list.key_find(model.library.drawings, name);
        if ($ instanceof Ok) {
          return open_drawing(
            model,
            (() => {
              let _record = model.library;
              return new $data.Library(_record.drawings, name);
            })(),
          );
        } else {
          return [model, $effect.none()];
        }
      }
    } else if (msg instanceof NewDrawing) {
      return [
        model,
        $effect.from(
          (dispatch) => {
            return dispatch(new NamedDrawing($data.prompt_drawing_name()));
          },
        ),
      ];
    } else if (msg instanceof NamedDrawing) {
      let raw_name = msg[0];
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.output,
        model.library,
        model.shape_slider,
        model.speed,
        model.notice,
        model.library_revision + 1,
        model.style,
      );
      let name = $string.trim(raw_name);
      if (name === "") {
        return [model$1, $effect.none()];
      } else {
        let $ = $list.key_find(model$1.library.drawings, name);
        if ($ instanceof Ok) {
          return [
            new Model(
              model$1.source,
              model$1.code_open,
              model$1.output,
              model$1.library,
              model$1.shape_slider,
              model$1.speed,
              "That name already exists. Choose another name.",
              model$1.library_revision,
              model$1.style,
            ),
            $effect.none(),
          ];
        } else {
          return open_drawing(
            model$1,
            new $data.Library(
              $list.append(
                model$1.library.drawings,
                listPrepend([name, default_code], $List$Empty$const),
              ),
              name,
            ),
          );
        }
      }
    } else if (msg instanceof Reset) {
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.library,
          model.shape_slider,
          1.0,
          model.notice,
          model.library_revision,
          model.style,
        ),
        $effect.from(
          (_) => {
            $render.reset_clock();
            return $render.set_speed(1.0);
          },
        ),
      ];
    } else if (msg instanceof SetSymmetry) {
      let value = msg[0];
      return update_style(
        model,
        (() => {
          let _record = model.style;
          return new $studio.Settings(
            value,
            _record.palette,
            _record.finish,
            _record.width,
            _record.scale,
            _record.grid,
          );
        })(),
      );
    } else if (msg instanceof SetPalette) {
      let value = msg[0];
      return update_style(
        model,
        (() => {
          let _record = model.style;
          return new $studio.Settings(
            _record.symmetry,
            value,
            _record.finish,
            _record.width,
            _record.scale,
            _record.grid,
          );
        })(),
      );
    } else if (msg instanceof SetFinish) {
      let value = msg[0];
      return update_style(
        model,
        (() => {
          let _record = model.style;
          return new $studio.Settings(
            _record.symmetry,
            _record.palette,
            value,
            _record.width,
            _record.scale,
            _record.grid,
          );
        })(),
      );
    } else if (msg instanceof SetWidth) {
      let value = msg[0];
      return update_style(
        model,
        (() => {
          let _record = model.style;
          return new $studio.Settings(
            _record.symmetry,
            _record.palette,
            _record.finish,
            $int.clamp(
              (() => {
                let _pipe = $int.parse(value);
                return $result.unwrap(_pipe, model.style.width);
              })(),
              25,
              300,
            ),
            _record.scale,
            _record.grid,
          );
        })(),
      );
    } else if (msg instanceof SetScale) {
      let value = msg[0];
      return update_style(
        model,
        (() => {
          let _record = model.style;
          return new $studio.Settings(
            _record.symmetry,
            _record.palette,
            _record.finish,
            _record.width,
            $int.clamp(
              (() => {
                let _pipe = $int.parse(value);
                return $result.unwrap(_pipe, model.style.scale);
              })(),
              25,
              125,
            ),
            _record.grid,
          );
        })(),
      );
    } else if (msg instanceof ToggleGrid) {
      return update_style(
        model,
        (() => {
          let _record = model.style;
          return new $studio.Settings(
            _record.symmetry,
            _record.palette,
            _record.finish,
            _record.width,
            _record.scale,
            !model.style.grid,
          );
        })(),
      );
    } else if (msg instanceof ResetStyle) {
      return update_style(model, $studio.defaults());
    } else {
      let name = $studio.demo_name(model.library.drawings, 0);
      let style = new $studio.Settings(
        "original",
        "apex",
        "neon",
        100,
        100,
        true,
      );
      let $ = open_drawing(
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.library,
          model.shape_slider,
          1.0,
          model.notice,
          model.library_revision,
          style,
        ),
        new $data.Library(
          $list.append(
            model.library.drawings,
            listPrepend([name, $studio.demo_source], $List$Empty$const),
          ),
          name,
        ),
      );
      let model$1 = $[0];
      let open_effect = $[1];
      return [
        model$1,
        $effect.batch(
          listPrepend(
            open_effect,
            listPrepend(
              $effect.from(
                (_) => {
                  $studio.save(style);
                  return $render.set_speed(1.0);
                },
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ];
    }
  }
}

function style_slider(id, label, value, low, high, on_input) {
  return $html.div(
    listPrepend($attr.class$("studio-field"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.for$(id), $List$Empty$const),
        listPrepend(
          $html.text(((label + " · ") + $int.to_string(value)) + "%"),
          $List$Empty$const,
        ),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.id(id),
            listPrepend(
              $attr.type_("range"),
              listPrepend(
                $attr.attribute("min", low),
                listPrepend(
                  $attr.attribute("max", high),
                  listPrepend(
                    $attr.attribute("step", "5"),
                    listPrepend(
                      $attr.value($int.to_string(value)),
                      listPrepend($event.on_input(on_input), $List$Empty$const),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function style_select(id, label, selected, options, on_change) {
  return $html.div(
    listPrepend($attr.class$("studio-field"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.for$(id), $List$Empty$const),
        listPrepend($html.text(label), $List$Empty$const),
      ),
      listPrepend(
        $html.select(
          listPrepend(
            $attr.id(id),
            listPrepend(
              $attr.value(selected),
              listPrepend($event.on_change(on_change), $List$Empty$const),
            ),
          ),
          $list.map(
            options,
            (option) => {
              return $html.option(
                listPrepend(
                  $attr.value(option[0]),
                  listPrepend(
                    $attr.selected(option[0] === selected),
                    $List$Empty$const,
                  ),
                ),
                option[1],
              );
            },
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_studio(model) {
  return $html.details(
    listPrepend(
      $attr.class$("studio-panel"),
      listPrepend($attr.attribute("open", ""), $List$Empty$const),
    ),
    listPrepend(
      $html.summary(
        $List$Empty$const,
        listPrepend($html.text("Livery workshop"), $List$Empty$const),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("studio-fields"), $List$Empty$const),
          listPrepend(
            style_select(
              "symmetry",
              "Symmetry",
              model.style.symmetry,
              listPrepend(
                ["original", "Original"],
                listPrepend(
                  ["mirror", "Mirror"],
                  listPrepend(
                    ["radial2", "2 sectors"],
                    listPrepend(
                      ["radial4", "4 sectors"],
                      listPrepend(["radial8", "8 sectors"], $List$Empty$const),
                    ),
                  ),
                ),
              ),
              (var0) => { return new SetSymmetry(var0); },
            ),
            listPrepend(
              style_select(
                "palette",
                "Palette",
                model.style.palette,
                listPrepend(
                  ["original", "Original blue"],
                  listPrepend(
                    ["apex", "Apex orange"],
                    listPrepend(
                      ["ice", "Ice"],
                      listPrepend(["berkeley", "Berkeley"], $List$Empty$const),
                    ),
                  ),
                ),
                (var0) => { return new SetPalette(var0); },
              ),
              listPrepend(
                style_select(
                  "finish",
                  "Line finish",
                  model.style.finish,
                  listPrepend(
                    ["solid", "Solid"],
                    listPrepend(
                      ["dashed", "Dashed"],
                      listPrepend(["neon", "Neon"], $List$Empty$const),
                    ),
                  ),
                  (var0) => { return new SetFinish(var0); },
                ),
                listPrepend(
                  style_slider(
                    "stroke-width",
                    "Stroke",
                    model.style.width,
                    "25",
                    "300",
                    (var0) => { return new SetWidth(var0); },
                  ),
                  listPrepend(
                    style_slider(
                      "drawing-scale",
                      "Scale",
                      model.style.scale,
                      "25",
                      "125",
                      (var0) => { return new SetScale(var0); },
                    ),
                    listPrepend(
                      $html.div(
                        listPrepend(
                          $attr.class$("studio-actions"),
                          $List$Empty$const,
                        ),
                        listPrepend(
                          $html.button(
                            listPrepend(
                              $attr.class$("icon-btn"),
                              listPrepend(
                                $attr.attribute(
                                  "aria-pressed",
                                  (() => {
                                    let $ = model.style.grid;
                                    if ($) {
                                      return "true";
                                    } else {
                                      return "false";
                                    }
                                  })(),
                                ),
                                listPrepend(
                                  $event.on_click(Msg$ToggleGrid$const),
                                  $List$Empty$const,
                                ),
                              ),
                            ),
                            listPrepend(
                              $html.text(
                                (() => {
                                  let $ = model.style.grid;
                                  if ($) {
                                    return "Grid on";
                                  } else {
                                    return "Grid off";
                                  }
                                })(),
                              ),
                              $List$Empty$const,
                            ),
                          ),
                          listPrepend(
                            $html.button(
                              listPrepend(
                                $attr.class$("icon-btn"),
                                listPrepend(
                                  $event.on_click(Msg$ResetStyle$const),
                                  $List$Empty$const,
                                ),
                              ),
                              listPrepend(
                                $html.text("Reset style"),
                                $List$Empty$const,
                              ),
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.p(
            listPrepend($attr.class$("studio-note"), $List$Empty$const),
            listPrepend(
              $html.text(
                "Style any drawing. Your code stays yours. Settings save in this browser.",
              ),
              $List$Empty$const,
            ),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("slider-control"), $List$Empty$const),
        listPrepend(
          $html.label(
            listPrepend($attr.for$("shape-slider"), $List$Empty$const),
            listPrepend(
              $html.text("Shape · " + $int.to_string(model.shape_slider)),
              $List$Empty$const,
            ),
          ),
          listPrepend(
            $html.input(
              listPrepend(
                $attr.id("shape-slider"),
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.attribute("data-test-id", "shape-slider"),
                    listPrepend(
                      $attr.attribute("min", "0"),
                      listPrepend(
                        $attr.attribute("max", "100"),
                        listPrepend(
                          $attr.attribute("step", "1"),
                          listPrepend(
                            $attr.value($int.to_string(model.shape_slider)),
                            listPrepend(
                              $event.on_input(
                                (var0) => { return new SetShape(var0); },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("slider-control"), $List$Empty$const),
          listPrepend(
            $html.label(
              listPrepend($attr.for$("speed-slider"), $List$Empty$const),
              listPrepend(
                $html.text(("Speed · " + $float.to_string(model.speed)) + "×"),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.id("speed-slider"),
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("data-test-id", "speed-slider"),
                      listPrepend(
                        $attr.attribute("min", "-3"),
                        listPrepend(
                          $attr.attribute("max", "3"),
                          listPrepend(
                            $attr.attribute("step", "0.1"),
                            listPrepend(
                              $attr.value($float.to_string(model.speed)),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetSpeed(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              listPrepend(
                $html.span(
                  listPrepend($attr.class$("control-hint"), $List$Empty$const),
                  listPrepend(
                    $html.text("Negative reverses · 0 pauses"),
                    $List$Empty$const,
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
        listPrepend(
          $html.div(
            listPrepend($attr.class$("playback"), $List$Empty$const),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $event.on_click(new SetSpeed("1.0")),
                    $List$Empty$const,
                  ),
                ),
                listPrepend($html.text("Play"), $List$Empty$const),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $attr.class$("icon-btn"),
                    listPrepend(
                      $event.on_click(new SetSpeed("0.0")),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend($html.text("Pause"), $List$Empty$const),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.class$("icon-btn"),
                      listPrepend(
                        $event.on_click(Msg$Reset$const),
                        $List$Empty$const,
                      ),
                    ),
                    listPrepend($html.text("Restart"), $List$Empty$const),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_library(model) {
  return $html.div(
    listPrepend($attr.class$("library-bar"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.for$("drawing-select"), $List$Empty$const),
        listPrepend($html.text("Drawing"), $List$Empty$const),
      ),
      listPrepend(
        $html.select(
          listPrepend(
            $attr.id("drawing-select"),
            listPrepend(
              $attr.attribute("data-test-id", "drawing-select"),
              listPrepend(
                $attr.value(model.library.selected),
                listPrepend(
                  $event.on_change(
                    (var0) => { return new SelectDrawing(var0); },
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          $list.append(
            $list.map(
              model.library.drawings,
              (drawing) => {
                return $html.option(
                  listPrepend(
                    $attr.value(drawing[0]),
                    listPrepend(
                      $attr.selected(drawing[0] === model.library.selected),
                      $List$Empty$const,
                    ),
                  ),
                  drawing[0],
                );
              },
            ),
            listPrepend(
              $html.option(
                listPrepend($attr.value(""), $List$Empty$const),
                "+ New drawing…",
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.button(
            listPrepend(
              $attr.class$("icon-btn"),
              listPrepend(
                $event.on_click(Msg$NewDrawing$const),
                $List$Empty$const,
              ),
            ),
            listPrepend($html.text("+ New"), $List$Empty$const),
          ),
          listPrepend(
            $html.span(
              listPrepend($attr.class$("save-hint"), $List$Empty$const),
              listPrepend(
                $html.text("Edits save automatically"),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              (() => {
                let $ = model.notice;
                if ($ === "") {
                  return $element.none();
                } else {
                  let notice = $;
                  return $html.span(
                    listPrepend(
                      $attr.class$("notice"),
                      listPrepend(
                        $attr.attribute("role", "status"),
                        $List$Empty$const,
                      ),
                    ),
                    listPrepend($html.text(notice), $List$Empty$const),
                  );
                }
              })(),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(
        $html.div(
          listPrepend($attr.class$("drawing-col"), $List$Empty$const),
          listPrepend(
            $html.header(
              listPrepend($attr.class$("studio-header"), $List$Empty$const),
              listPrepend(
                $html.div(
                  $List$Empty$const,
                  listPrepend(
                    $html.p(
                      listPrepend($attr.class$("eyebrow"), $List$Empty$const),
                      listPrepend(
                        $html.text("ANIMATOR / LIVERY LAB"),
                        $List$Empty$const,
                      ),
                    ),
                    listPrepend(
                      $html.h1(
                        $List$Empty$const,
                        listPrepend(
                          $html.text("Apex Studio"),
                          $List$Empty$const,
                        ),
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $attr.class$("icon-btn primary-btn"),
                      listPrepend(
                        $event.on_click(Msg$LoadCircuit$const),
                        $List$Empty$const,
                      ),
                    ),
                    listPrepend(
                      $html.text("Try Apex Circuit"),
                      $List$Empty$const,
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $keyed.div(
                $List$Empty$const,
                listPrepend(
                  [$int.to_string(model.library_revision), view_library(model)],
                  $List$Empty$const,
                ),
              ),
              listPrepend(
                $html.div(
                  listPrepend(
                    $attr.class$(
                      (() => {
                        let $1 = model.style.grid;
                        if ($1) {
                          return "canvas-area alignment-grid";
                        } else {
                          return "canvas-area";
                        }
                      })(),
                    ),
                    $List$Empty$const,
                  ),
                  listPrepend(
                    view_reveal_code(model),
                    listPrepend(
                      $html.canvas(
                        listPrepend(
                          $attr.id("animation-canvas"),
                          listPrepend(
                            $attr.class$("canvas"),
                            listPrepend(
                              $attr.attribute("aria-label", "Animated drawing"),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                      listPrepend(
                        (() => {
                          let $1 = model.output;
                          if ($1 === "") {
                            return $element.none();
                          } else {
                            let message = $1;
                            return $html.pre(
                              listPrepend(
                                $attr.class$("drawing-error"),
                                listPrepend(
                                  $attr.attribute("role", "alert"),
                                  $List$Empty$const,
                                ),
                              ),
                              listPrepend(
                                $html.text(message),
                                $List$Empty$const,
                              ),
                            );
                          }
                        })(),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                ),
                listPrepend(
                  view_controls(model),
                  listPrepend(view_studio(model), $List$Empty$const),
                ),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      563,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 15480,
        end: 15529,
        pattern_start: 15491,
        pattern_end: 15496
      }
    )
  }
  return undefined;
}
