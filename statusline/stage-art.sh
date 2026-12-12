#!/usr/bin/env bash
# Evolution stage art for the shell renderers (status line and tmux popup).
# Mirrors decorateStage()/getStageArt() in server/art.ts; keep the two in sync.
#
#   1 Egg        generic egg            5 Elder   sparkles + glowing base
#   2 Hatchling  species art            6 Mythic  box-drawing frame
#   3 Juvenile   ground line            7 Cosmic  double frame, stars move per frame
#   4 Adult      side marks + base
#
# Usage: set STAGE_LINES=(art lines) and STAGE_HAT, then
#   stage_art <stage> <frame> <eye>
# On return STAGE_LINES holds the decorated art and STAGE_HAT the hat, both
# shifted so the hat stays centered over the creature.

# Display width of $1 in STAGE_W: characters, counted the same in any locale
# (all art characters are one column wide).
_stage_width() {
  local LC_ALL=C
  local t="${1//[$'\x80'-$'\xbf']/}"
  STAGE_W=${#t}
}

# $2 copies of the string $1 in STAGE_REP.
_stage_repeat() {
  local s
  printf -v s '%*s' "$2" ''
  STAGE_REP="${s// /$1}"
}

stage_art() {
  local stage="${1:-2}" frame="${2:-0}" E="$3" l i n lead=999 W=0
  case "$stage" in ''|*[!0-9]*) stage=2 ;; esac

  if [ "$stage" -le 1 ]; then
    STAGE_LINES=("  ___" " / ~ \\" "( ${E}.${E} )" " \\___/")
  fi

  # Drop blank lines; from Juvenile on, also the indent shared by art and hat.
  local -a art=()
  for l in "${STAGE_LINES[@]}"; do [ -n "${l// /}" ] && art+=("$l"); done
  # Egg and Hatchling keep the hand-placed indent the renderers already expect.
  [ "$stage" -le 2 ] && { STAGE_LINES=("${art[@]}"); return 0; }
  for l in "${art[@]}" "$STAGE_HAT"; do
    [ -z "${l// /}" ] && continue
    n="${l%%[! ]*}"
    [ "${#n}" -lt "$lead" ] && lead=${#n}
  done
  [ "$lead" -eq 999 ] && lead=0
  for i in "${!art[@]}"; do
    art[$i]="${art[$i]:$lead}"
    _stage_width "${art[$i]}"
    [ "$STAGE_W" -gt "$W" ] && W=$STAGE_W
  done
  [ -n "$STAGE_HAT" ] && STAGE_HAT="${STAGE_HAT:$lead}"

  # Right-pad every row to W so side ornaments line up.
  local -a body=()
  for l in "${art[@]}"; do
    _stage_width "$l"
    printf -v l '%s%*s' "$l" $(( W - STAGE_W )) ''
    body+=("$l")
  done

  local dash eq top bot
  local -a left right
  _stage_repeat '─' "$W"; dash="$STAGE_REP"
  _stage_repeat '═' "$W"; eq="$STAGE_REP"
  STAGE_LINES=()
  case "$stage" in
    3)
      _stage_repeat '─' $(( W > 2 ? W - 2 : 0 ))
      STAGE_LINES=("${art[@]}" "·${STAGE_REP}·")
      return ;;
    # Side marks per body row (arrays, not strings, so multibyte is safe in any locale).
    4) top="";                            bot="·─${eq}─·"; left=(" " "‹" "·" " "); right=(" " "›" "·" " ") ;;
    5) printf -v top '✧ %*s ✧' "$W" '';   bot="✧─${eq}─✧"; left=(" " "✦" "·" " "); right=(" " "✦" "·" " ") ;;
    6) top="╭✦${dash}✦╮";                bot="╰✦${dash}✦╯"; left=("│" "│" "│" "│"); right=("│" "│" "│" "│") ;;
    *)
      case $(( frame % 3 )) in
        0) top="╔✦${eq}✧╗"; bot="╚✧${eq}✦╝"; left=("║" "⋆" "║" "·"); right=("·" "║" "⋆" "║") ;;
        1) top="╔✧${eq}⋆╗"; bot="╚⋆${eq}✧╝"; left=("·" "║" "✦" "║"); right=("║" "✦" "║" "·") ;;
        2) top="╔⋆${eq}✦╗"; bot="╚✦${eq}⋆╝"; left=("║" "·" "║" "✧"); right=("✧" "║" "·" "║") ;;
      esac ;;
  esac
  # Rows past the 4th: spaces for Adult/Elder, the frame edge for Mythic/Cosmic.
  local edge=" "
  [ "$stage" -eq 6 ] && edge="│"
  [ "$stage" -ge 7 ] && edge="║"
  [ -n "$top" ] && STAGE_LINES+=("$top")
  for i in "${!body[@]}"; do
    if [ "$i" -lt 4 ]; then
      STAGE_LINES+=("${left[$i]} ${body[$i]} ${right[$i]}")
    else
      STAGE_LINES+=("${edge} ${body[$i]} ${edge}")
    fi
  done
  STAGE_LINES+=("$bot")
  [ -n "$STAGE_HAT" ] && STAGE_HAT="  ${STAGE_HAT}"
  return 0
}
