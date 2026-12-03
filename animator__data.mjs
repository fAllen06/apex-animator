
import * as $json from "./gleam_json__gleam__json.mjs";
import * as $decode from "./gleam_stdlib__gleam__dynamic__decode.mjs";
import * as $list from "./gleam_stdlib__gleam__list.mjs";
import * as $result from "./gleam_stdlib__gleam__result.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./animator__data_ffi.mjs";
import * as $examples from "./animator__examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./animator__gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

const FILEPATH = "src/data.gleam";

export class Library extends $CustomType {
  constructor(drawings, selected) {
    super();
    this.drawings = drawings;
    this.selected = selected;
  }
}
export const Library$Library = (drawings, selected) =>
  new Library(drawings, selected);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$selected = (value) => value.selected;
export const Library$Library$1 = (value) => value.selected;

const storage_key = "animator.library.v1";

function library_decoder() {
  let drawing_decoder = $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
  return $decode.field(
    "drawings",
    $decode.list(drawing_decoder),
    (drawings) => {
      return $decode.field(
        "selected",
        $decode.string,
        (selected) => {
          return $decode.success(new Library(drawings, selected));
        },
      );
    },
  );
}

/**
 * Restore source verbatim, including unfinished or invalid programs.
 */
export function load() {
  let _block;
  let _pipe = storage_get(storage_key);
  _block = $result.try$(
    _pipe,
    (text) => {
      let _pipe$1 = $json.parse(text, library_decoder());
      return $result.replace_error(_pipe$1, undefined);
    },
  );
  let saved = _block;
  if (saved instanceof Ok) {
    let $ = saved[0].drawings;
    if ($ instanceof $Empty) {
      let $1 = $examples.all;
      let first;
      if ($1 instanceof $Empty) {
        throw makeError(
          "let_assert",
          FILEPATH,
          "data",
          43,
          "load",
          "Pattern match failed, no pattern matched the value.",
          {
            value: $1,
            start: 1217,
            end: 1254,
            pattern_start: 1228,
            pattern_end: 1239
          }
        )
      } else {
        first = $1.head;
      }
      return new Library($examples.all, first[0]);
    } else {
      let selected = saved[0].selected;
      let first = $.head;
      let rest = $.tail;
      let drawings = listPrepend(first, rest);
      let _block$1;
      let $1 = $list.key_find(drawings, selected);
      if ($1 instanceof Ok) {
        _block$1 = selected;
      } else {
        _block$1 = first[0];
      }
      let selected$1 = _block$1;
      return new Library(drawings, selected$1);
    }
  } else {
    let $ = $examples.all;
    let first;
    if ($ instanceof $Empty) {
      throw makeError(
        "let_assert",
        FILEPATH,
        "data",
        43,
        "load",
        "Pattern match failed, no pattern matched the value.",
        {
          value: $,
          start: 1217,
          end: 1254,
          pattern_start: 1228,
          pattern_end: 1239
        }
      )
    } else {
      first = $.head;
    }
    return new Library($examples.all, first[0]);
  }
}

export function save(library) {
  let _pipe = $json.object(
    listPrepend(
      ["selected", $json.string(library.selected)],
      listPrepend(
        [
          "drawings",
          $json.array(
            library.drawings,
            (drawing) => {
              return $json.object(
                listPrepend(
                  ["name", $json.string(drawing[0])],
                  listPrepend(
                    ["source", $json.string(drawing[1])],
                    $List$Empty$const,
                  ),
                ),
              );
            },
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
  let _pipe$1 = $json.to_string(_pipe);
  return ((_capture) => { return storage_set(storage_key, _capture); })(_pipe$1);
}

export function source(library) {
  let _pipe = $list.key_find(library.drawings, library.selected);
  return $result.unwrap(_pipe, "");
}

export function set_source(library, source) {
  return new Library(
    $list.map(
      library.drawings,
      (drawing) => {
        let $ = drawing[0] === library.selected;
        if ($) {
          return [drawing[0], source];
        } else {
          return drawing;
        }
      },
    ),
    library.selected,
  );
}
