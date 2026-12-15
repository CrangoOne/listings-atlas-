! function() {
    const e = document.createElement("link").relList;
    if (!(e && e.supports && e.supports("modulepreload"))) {
        for (const e of document.querySelectorAll('link[rel="modulepreload"]')) t(e);
        new MutationObserver(e => {
            for (const l of e)
                if ("childList" === l.type)
                    for (const e of l.addedNodes) "LINK" === e.tagName && "modulepreload" === e.rel && t(e)
        }).observe(document, {
            childList: !0,
            subtree: !0
        })
    }

    function t(e) {
        if (e.ep) return;
        e.ep = !0;
        const t = function(e) {
            const t = {};
            return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), "use-credentials" === e.crossOrigin ? t.credentials = "include" : "anonymous" === e.crossOrigin ? t.credentials = "omit" : t.credentials = "same-origin", t
        }(e);
        fetch(e.href, t)
    }
}();
const we = 1,
    ve = "Piece catalog: what can be placed. Adding a piece or a facing variant means new art (art task), not a placement change.",
    ke = ["floor", "carpet", "wall", "object", "item"],
    layerLabels = {
        floor: "Floor",
        carpet: "Rugs",
        wall: "Wall",
        object: "Objects",
        item: "On top"
    },
    xe={"floor":{"layer":"floor","atlas":"periodic","period":4,"note":"Honey-oak wood floor. Seamless: atlas cell = (x mod 4, y mod 4). Place it to fill a missing cell. Erase stays locked."},"floor_stone":{"layer":"floor","tileset":"floor_stone","atlas":"periodic","period":4,"note":"Warm flagstone floor. Same seamless period as wood. Place it to fill a missing cell. Erase stays locked."},"floor_stone_large":{"layer":"floor","tileset":"floor_stone_large","atlas":"periodic","period":4,"note":"Floor-stone family: larger irregular flagstones (same painted palette as floor_stone)."},"floor_stone_cobble":{"layer":"floor","tileset":"floor_stone_cobble","atlas":"periodic","period":4,"note":"Floor-stone family: smaller cobble pavers (same painted palette as floor_stone)."},"floor_stone_worn":{"layer":"floor","tileset":"floor_stone_worn","atlas":"periodic","period":4,"note":"Floor-stone family: worn / chipped flagstones (same painted palette as floor_stone)."},"floor_stone_fix_a":{"layer":"floor","tileset":"floor_stone_fix_a","atlas":"periodic","period":4,"note":"Keeper seam fix A: stock seamless then edge-biased mortar re-darken (floor only)."},"floor_stone_fix_b":{"layer":"floor","tileset":"floor_stone_fix_b","atlas":"periodic","period":4,"note":"Keeper seam fix B: stock seamless then stronger global + edge joints (floor only)."},"floor_stone_fix_c":{"layer":"floor","tileset":"floor_stone_fix_c","atlas":"periodic","period":4,"note":"Keeper seam fix C: roll joint to seam, seamless, then re-darken (floor only)."},"floor_wood_b":{"layer":"floor","tileset":"floor_wood_b","atlas":"periodic","period":4,"note":"Honey-oak wood floor variant B. Same seamless period as wood A. Place it to fill a missing cell."},"floor_earthen_stone":{"layer":"floor","tileset":"floor_earthen_stone","atlas":"periodic","period":4,"note":"Tavern basement packed dirt floor (color-matched to chunky cellar mud-brick keeper #07). Same seamless period as other floors. Place it to fill a missing cell."},"floor_earthen_wood":{"layer":"floor","tileset":"floor_earthen_wood","atlas":"periodic","period":4,"note":"Earthen biome timber floor. Same seamless period as other floors. Place it to fill a missing cell."},"floor_earthen_umber":{"layer":"floor","tileset":"floor_earthen_umber","atlas":"periodic","period":4,"note":"Common-room umber timber floorboards (keeper #1). Same seamless period as other floors. Place it to fill a missing cell."},"floor_earthen_ashlar":{"layer":"floor","tileset":"floor_earthen_ashlar","atlas":"periodic","period":4,"note":"Common-room pale ashlar floor (keeper #3). Same seamless period as other floors. Place it to fill a missing cell."},"floor_earthen_brick":{"layer":"floor","tileset":"floor_earthen_brick","atlas":"periodic","period":4,"note":"Common-room brick herringbone floor (keeper #5). Same seamless period as other floors. Place it to fill a missing cell."},"floor_earthen_pine":{"layer":"floor","tileset":"floor_earthen_pine","atlas":"periodic","period":4,"note":"Common-room wide pine floorboards (keeper #6). Same seamless period as other floors. Place it to fill a missing cell."},"floor_proposal_a":{"layer":"floor","tileset":"floor_pa","atlas":"periodic","period":4,"note":"Sprite AI honey-oak floorboards (flat lighting, no frame). Seamless. Place it to fill a missing cell. Erase stays locked."},"carpet_round":{"layer":"carpet","atlas":[0,0]},"carpet_rect":{"layer":"carpet","atlas":[1,0]},"wall":{"layer":"wall","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Honey-oak timber wall. Facing = which room side the wall stands on. Atlas columns ne/nw/se/sw map to front-left/front-right/back-left/back-right. Tip corners: place both meeting facings on the same tip cell (e.g. back-left + back-right on [-3,-3]); one cell may hold multiple wall edges. Use front-left to close or divide along y = max (south)."},"wall_window":{"layer":"wall","facings":{"front-left":[0,1],"front-right":[1,1],"back-left":[2,1],"back-right":[3,1]}},"wall_door":{"layer":"wall","tileset":"wall_door","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Timber wall with a closed oak door. Straight facings only (no corner L)."},"wall_stone":{"layer":"wall","tileset":"wall_stone","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Basement mud-brick stone wall (unpaired). Same facings and slab thickness as timber."},"wall_stone_window":{"layer":"wall","tileset":"wall_stone","facings":{"front-left":[0,1],"front-right":[1,1],"back-left":[2,1],"back-right":[3,1]},"note":"Basement stone wall with a small barred window."},"wall_stone_comfy":{"layer":"wall","tileset":"wall_stone_comfy","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Comfy pair1 stone wall (floor-phase paired, 16 cols). Pair with floor_stone."},"wall_stone_large":{"layer":"wall","tileset":"wall_stone_large","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Floor-stone family wall paired to floor_stone_large."},"wall_stone_large_window":{"layer":"wall","tileset":"wall_stone_large","facings":{"front-left":[0,1],"front-right":[1,1],"back-left":[2,1],"back-right":[3,1]},"note":"Floor-stone family large wall with barred window."},"wall_stone_cobble":{"layer":"wall","tileset":"wall_stone_cobble","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Floor-stone family wall paired to floor_stone_cobble."},"wall_stone_cobble_window":{"layer":"wall","tileset":"wall_stone_cobble","facings":{"front-left":[0,1],"front-right":[1,1],"back-left":[2,1],"back-right":[3,1]},"note":"Floor-stone family cobble wall with barred window."},"wall_stone_worn":{"layer":"wall","tileset":"wall_stone_worn","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Floor-stone family wall paired to floor_stone_worn."},"wall_stone_worn_window":{"layer":"wall","tileset":"wall_stone_worn","facings":{"front-left":[0,1],"front-right":[1,1],"back-left":[2,1],"back-right":[3,1]},"note":"Floor-stone family worn wall with barred window."},"wall_stone_comfy_window":{"layer":"wall","tileset":"wall_stone_comfy","facings":{"front-left":[0,1],"front-right":[1,1],"back-left":[2,1],"back-right":[3,1]},"note":"Comfy pair1 stone wall with a small barred window."},"wall_ashlar":{"layer":"wall","tileset":"wall_ashlar","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Fine cool ashlar courses (unpaired, no floor climb). Pair with floor_stone."},"wall_ashlar_window":{"layer":"wall","tileset":"wall_ashlar","facings":{"front-left":[0,1],"front-right":[1,1],"back-left":[2,1],"back-right":[3,1]},"note":"Fine ashlar wall with a small barred window."},"wall_paired":{"layer":"wall","tileset":"wall_paired","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Floor-phase paired timber wall (16 cols). Soft-skirt join to the wood floor."},"wall_paired_window":{"layer":"wall","tileset":"wall_paired","facings":{"front-left":[0,1],"front-right":[1,1],"back-left":[2,1],"back-right":[3,1]},"note":"Paired timber wall with a small barred window."},"wall_corner_back":{"layer":"wall","atlas":[4,0],"note":"Outer-tip L se_sw (E-S-W foot, rises to N). Back tip [-3,-3] N."},"wall_corner_front":{"layer":"wall","atlas":[4,0],"note":"Same se_sw L as back: foot on outer S tip. Front tip [3,3]."},"wall_corner_left":{"layer":"wall","atlas":[5,0],"note":"Outer-tip L sw_nw (S-W-N foot). Left tip [-3,3] W."},"wall_corner_right":{"layer":"wall","atlas":[6,0],"note":"Outer-tip L ne_se (N-E-S foot). Right tip [3,-3] E."},"wall_stone_corner_back":{"layer":"wall","tileset":"wall_stone","atlas":[4,0],"note":"Stone se_sw L. Back tip [-3,-3]."},"wall_stone_corner_front":{"layer":"wall","tileset":"wall_stone","atlas":[4,0],"note":"Stone se_sw L. Front tip [3,3]."},"wall_stone_corner_left":{"layer":"wall","tileset":"wall_stone","atlas":[5,0],"note":"Stone sw_nw L. Left tip [-3,3]."},"wall_stone_corner_right":{"layer":"wall","tileset":"wall_stone","atlas":[6,0],"note":"Stone ne_se L. Right tip [3,-3]."},"wall_proposal_a":{"layer":"wall","tileset":"wall_pa","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Proposal A timber wall paired to the Sprite AI floor_pa albedo. Same facings as timber."},"wall_proposal_a_window":{"layer":"wall","tileset":"wall_pa","facings":{"front-left":[0,1],"front-right":[1,1],"back-left":[2,1],"back-right":[3,1]},"note":"Proposal A timber wall with a small barred window."},"wall_earthen":{"layer":"wall","tileset":"wall_earthen","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Earthen soft-skirt timber wall. Same facings as tavern timber; atlas also packs corner L columns."},"wall_earthen_window":{"layer":"wall","tileset":"wall_earthen","facings":{"front-left":[0,1],"front-right":[1,1],"back-left":[2,1],"back-right":[3,1]},"note":"Earthen timber wall with a small barred window."},"wall_earthen_corner_back":{"layer":"wall","tileset":"wall_earthen","atlas":[4,0],"note":"Earthen se_sw L. Back tip [-3,-3]."},"wall_earthen_corner_front":{"layer":"wall","tileset":"wall_earthen","atlas":[4,0],"note":"Earthen se_sw L. Front tip [3,3]."},"wall_earthen_corner_left":{"layer":"wall","tileset":"wall_earthen","atlas":[5,0],"note":"Earthen sw_nw L. Left tip [-3,3]."},"wall_earthen_corner_right":{"layer":"wall","tileset":"wall_earthen","atlas":[6,0],"note":"Earthen ne_se L. Right tip [3,-3]."},"wall_earthen_stone":{"layer":"wall","tileset":"wall_earthen_stone","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Basement shipping wall: mud-brick keeper #07 chunky cellar face (tip-safe soft-skirt bake). Same facings as timber; atlas packs corner L columns. Pair with floor_earthen_stone."},"wall_earthen_stone_window":{"layer":"wall","tileset":"wall_earthen_stone","facings":{"front-left":[0,1],"front-right":[1,1],"back-left":[2,1],"back-right":[3,1]},"note":"Earthen stone wall with a small barred window."},"wall_earthen_stone_corner_back":{"layer":"wall","tileset":"wall_earthen_stone","atlas":[4,0],"note":"Earthen stone se_sw L. Back tip [-3,-3]."},"wall_earthen_stone_corner_front":{"layer":"wall","tileset":"wall_earthen_stone","atlas":[4,0],"note":"Earthen stone se_sw L. Front tip [3,3]."},"wall_earthen_stone_corner_left":{"layer":"wall","tileset":"wall_earthen_stone","atlas":[5,0],"note":"Earthen stone sw_nw L. Left tip [-3,3]."},"wall_earthen_stone_corner_right":{"layer":"wall","tileset":"wall_earthen_stone","atlas":[6,0],"note":"Earthen stone ne_se L. Right tip [3,-3]."},"wall_earthen_umber":{"layer":"wall","tileset":"wall_earthen_umber","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Common-room umber timber wall with top beam (keeper #1). Same facings as timber."},"wall_earthen_ashlar":{"layer":"wall","tileset":"wall_earthen_ashlar","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Common-room pale ashlar wall, no timber top cap (keeper #3). Same facings as timber."},"wall_earthen_brick":{"layer":"wall","tileset":"wall_earthen_brick","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Common-room brick + half-timber wall, no timber top cap (keeper #5). Same facings as timber. Tip corners need both facings on the tip cell (no baked corner L in this atlas)."},"wall_earthen_pine":{"layer":"wall","tileset":"wall_earthen_pine","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Common-room fieldstone wall, no timber top cap (keeper #6). Same facings as timber."},"wall_mud_brick_sun_dried_ochre":{"layer":"wall","tileset":"wall_mud_brick_sun_dried_ochre","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Sun-dried ochre mud brick. Plain facings only (no window/corner row). Pair with floor_earthen_stone."},"wall_mud_brick_handmade_irregular":{"layer":"wall","tileset":"wall_mud_brick_handmade_irregular","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Handmade irregular mud brick. Plain facings only. Pair with floor_earthen_stone."},"wall_mud_brick_weathered_wash":{"layer":"wall","tileset":"wall_mud_brick_weathered_wash","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Weathered wash mud brick. Plain facings only. Pair with floor_earthen_stone."},"wall_mud_brick_chunky_cellar":{"layer":"wall","tileset":"wall_mud_brick_chunky_cellar","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Mud-brick keeper #07 chunky cellar (plain atlas, no window/corner row). Same face as wall_earthen_stone. Pair with floor_earthen_stone."},"wall_mud_brick_pale_dusty_clay":{"layer":"wall","tileset":"wall_mud_brick_pale_dusty_clay","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Pale dusty clay mud brick. Plain facings only. Pair with floor_earthen_stone."},"wall_mud_brick_reddish_mud":{"layer":"wall","tileset":"wall_mud_brick_reddish_mud","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Reddish mud brick. Plain facings only. Pair with floor_earthen_stone."},"wall_mud_brick_cool_gray_brown":{"layer":"wall","tileset":"wall_mud_brick_cool_gray_brown","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Cool gray-brown mud brick. Plain facings only. Pair with floor_earthen_stone."},"wall_mud_brick_flat_pixel_clay":{"layer":"wall","tileset":"wall_mud_brick_flat_pixel_clay","facings":{"front-left":[0,0],"front-right":[1,0],"back-left":[2,0],"back-right":[3,0]},"note":"Flat pixel clay mud brick. Plain facings only. Pair with floor_earthen_stone."},"counter_straight":{"layer":"object","tileset":"counter","atlas":[0,0],"art_facing":"front-right"},"counter_end_l":{"layer":"object","tileset":"counter","atlas":[1,0],"art_facing":"front-right"},"counter_end_r":{"layer":"object","tileset":"counter","atlas":[2,0],"art_facing":"front-right"},"counter_corner":{"layer":"object","tileset":"counter","atlas":[3,0],"art_facing":"front-right","note":"Baked L-bar unit. Its flat ends are part of the art, so alignment against the walls is an art task."},"bar_run_x":{"layer":"object","tileset":"counter","atlas":[4,0],"note":"Modular dark bar, runs along x (toward front-right). Arms end exactly on the cell boundary, so a run ending in a wall cell touches the wall."},"bar_run_y":{"layer":"object","tileset":"counter","atlas":[5,0],"note":"Modular dark bar, runs along y (toward front-left)."},"bar_end_x":{"layer":"object","tileset":"counter","atlas":[6,0],"note":"Open arm toward +x so it meets the elbow. The cap is the far end, toward -x (back-left wall)."},"bar_end_y":{"layer":"object","tileset":"counter","atlas":[7,0],"note":"Open arm toward +y so it meets the elbow. The cap is the far end, toward -y (back-right wall)."},"bar_elbow":{"layer":"object","tileset":"counter","atlas":[8,0],"note":"Elbow with arms toward -x and -y; encloses the back corner."},"table_round":{"layer":"object","tileset":"prop","atlas":[0,0],"note":"Wood A \u2014 warm honey round table (tables colored like chairs)."},"table_rect":{"layer":"object","tileset":"prop","atlas":[1,0],"note":"Wood A \u2014 warm honey rect table (tables colored like chairs)."},"chair":{"layer":"object","tileset":"prop","facings":{"front-right":[2,0],"front-left":[3,0],"back-left":[4,0],"back-right":[5,0]},"note":"Wood A \u2014 warm honey chair. Yaw = way a seated person looks. front-right sits on the -x side of a table, front-left on -y, back-left on +x, back-right on +y."},"table_round_b":{"layer":"object","tileset":"prop_wood_b","atlas":[0,0],"note":"Wood B \u2014 cool light-brown round table (chairs colored like table)."},"table_rect_b":{"layer":"object","tileset":"prop_wood_b","atlas":[1,0],"note":"Wood B \u2014 cool light-brown rect table (chairs colored like table)."},"chair_b":{"layer":"object","tileset":"prop_wood_b","facings":{"front-right":[2,0],"front-left":[3,0],"back-left":[4,0],"back-right":[5,0]},"note":"Wood B \u2014 cool light-brown chair (chairs colored like table). Same yaw rules as chair."},"tankard":{"layer":"item","tileset":"prop","atlas":[6,0],"note":"Wooden mug for the On top slot. Place it on a bar or table cell."},"glass":{"layer":"item","tileset":"prop","atlas":[7,0],"note":"Stemmed ale glass for the On top slot. Place it on a bar or table cell."},"barrel":{"layer":"object","tileset":"prop","atlas":[8,0],"note":"Upright oak barrel (refine01 #6, furniture-scale). Single yaw."},"barrel_tap":{"layer":"object","tileset":"prop","atlas":[9,0],"note":"Barrel with bronze tap. Same furniture scale; single yaw."},"barrel_foodkit":{"layer":"object","tileset":"prop","atlas":[10,0],"note":"Food-kit lid barrel (Kenney SE, #6 wood treatment). Single yaw."},"barrel_pair":{"layer":"object","tileset":"prop","atlas":[11,0],"note":"Paired/stacked barrels (Kenney pair). Wider footprint; furniture height."},"shelf_open":{"layer":"object","tileset":"prop","atlas":[12,0],"note":"Freestanding earthen-umber open shelf (Kenney SE + chair wood stain). Floor furniture scale."},"library_empty":{"layer":"object","tileset":"prop","facings":{"front-right":[13,0],"front-left":[14,0],"back-left":[15,0],"back-right":[16,0]},"note":"Floor Kenney library bookcase empty. 4 yaws (E/S/W/N). Open face = facing."},"library_half":{"layer":"object","tileset":"prop","facings":{"front-right":[17,0],"front-left":[18,0],"back-left":[19,0],"back-right":[20,0]},"note":"Floor Kenney library bookcase half-books. 4 yaws (E/S/W/N)."},"library_full":{"layer":"object","tileset":"prop","facings":{"front-right":[21,0],"front-left":[22,0],"back-left":[23,0],"back-right":[24,0]},"note":"Floor Kenney library bookcase full. 4 yaws (E/S/W/N)."},"wall_shelf":{"layer":"object","tileset":"wall_prop","facings":{"back-left":[0,0],"back-right":[1,0]},"note":"Kenney library empty hung on tall wall_prop (legacy wall mount). Prefer floor library_empty / library_half / library_full for room placement."},"wall_torch":{"layer":"object","tileset":"wall_prop","facings":{"back-left":[2,0],"back-right":[3,0]},"note":"Banded wood torch on wall_prop atlas. Plate and wraps follow the 2:1 wall, centered, two thirds down the rise. Static flame."},"wall_lamp":{"layer":"object","tileset":"wall_prop","facings":{"back-left":[4,0],"back-right":[5,0]},"note":"Hanging iron lantern on wall_prop atlas. Facing = wall side. Static glow only."}},_e= {
        schema: 1,
        note: ve,
        layers: ke,
        layer_labels: layerLabels,
        pieces: xe
    },
    Ee={"earthen":{"schema":1,"name":"earthen","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"wall side on the grid line y = 3 (south) \u2014 closed rectangle","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall","facing":"back-right","cells":[[-2,-3],[0,-3],[2,-3]]},{"id":"window_back_right","piece":"wall_window","facing":"back-right","cells":[[-1,-3],[1,-3]]},{"id":"wall_back_left","piece":"wall","facing":"back-left","cells":[[-3,-2],[-3,1],[-3,2]]},{"id":"window_back_left","piece":"wall_window","facing":"back-left","cells":[[-3,-1],[-3,0]]},{"id":"wall_front_right","piece":"wall","facing":"front-right","cells":[[3,-2],[3,1],[3,2]]},{"id":"window_front_right","piece":"wall_window","facing":"front-right","cells":[[3,-1],[3,0]]},{"id":"wall_front_left","piece":"wall","facing":"front-left","cells":[[-2,3],[0,3],[2,3]]},{"id":"window_front_left","piece":"wall_window","facing":"front-left","cells":[[-1,3],[1,3]]}]},"earthen_stone":{"schema":1,"name":"earthen_stone","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"wall side on the grid line y = 3 (south) \u2014 closed rectangle","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor_earthen_stone","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall_earthen_stone","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall_earthen_stone","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]},{"id":"wall_front_right","piece":"wall_earthen_stone","facing":"front-right","cells":[[3,-2],[3,-1],[3,0],[3,1],[3,2]]},{"id":"wall_front_left","piece":"wall_earthen_stone","facing":"front-left","cells":[[-2,3],[-1,3],[0,3],[1,3],[2,3]]}]},"library_floor_test":{"schema":1,"name":"library_floor_test","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]},{"id":"wall_front_right","piece":"wall","facing":"front-right","cells":[[3,-2],[3,-1],[3,0],[3,1],[3,2]]},{"id":"library_empty","piece":"library_empty","facing":"front-left","cell":[-1,-1]},{"id":"library_half","piece":"library_half","facing":"front-right","cell":[0,-1]},{"id":"library_full","piece":"library_full","facing":"back-left","cell":[1,-1]},{"id":"library_empty_br","piece":"library_empty","facing":"back-right","cell":[1,1]},{"id":"chair_scale","piece":"chair","facing":"front-right","cell":[0,1]}]},"tavern":{"schema":1,"name":"tavern","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"carpet_left","piece":"carpet_round","cell":[-1,1]},{"id":"carpet_right","piece":"carpet_rect","cell":[1,1]},{"id":"wall_back_right","piece":"wall","facing":"back-right","cells":[[-2,-3],[0,-3],[2,-3]]},{"id":"window_back_right","piece":"wall_window","facing":"back-right","cells":[[-1,-3],[1,-3]]},{"id":"wall_back_left","piece":"wall","facing":"back-left","cells":[[-3,-2],[-3,1],[-3,2]]},{"id":"window_back_left","piece":"wall_window","facing":"back-left","cells":[[-3,-1],[-3,0]]},{"id":"wall_front_right","piece":"wall","facing":"front-right","cells":[[3,-2],[3,1],[3,2]]},{"id":"window_front_right","piece":"wall_window","facing":"front-right","cells":[[3,-1],[3,0]]},{"id":"bar","piece":"counter_corner","cell":[-2,-2]},{"id":"glass_bar","piece":"glass","cell":[-2,-2]},{"id":"table_left","piece":"table_round_b","cell":[-1,1]},{"id":"tankard_table","piece":"tankard","cell":[-1,1]},{"id":"chair_left_n","piece":"chair_b","facing":"front-left","cell":[-1,0]},{"id":"chair_left_w","piece":"chair_b","facing":"front-right","cell":[-2,1]},{"id":"chair_left_s","piece":"chair_b","facing":"back-right","cell":[-1,2]},{"id":"table_right","piece":"table_rect_b","cell":[1,1]},{"id":"chair_right_n","piece":"chair_b","facing":"front-left","cell":[1,0]},{"id":"chair_right_e","piece":"chair_b","facing":"back-left","cell":[2,1]},{"id":"chair_right_s","piece":"chair_b","facing":"back-right","cell":[1,2]},{"id":"barrel_bar","piece":"barrel","cell":[-1,-2]},{"id":"barrel_tap_bar","piece":"barrel_tap","cell":[-2,-1]},{"id":"barrel_food_corner","piece":"barrel_foodkit","cell":[2,-2]},{"id":"barrel_pair_side","piece":"barrel_pair","cell":[2,0]},{"id":"shelf_behind_bar","piece":"wall_shelf","facing":"back-left","cell":[-3,-2]}]},"tavern_basement":{"schema":1,"name":"tavern_basement","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"wall side on the grid line y = 3 (south) \u2014 closed rectangle","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor_earthen_stone","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall_earthen_stone","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall_earthen_stone","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]},{"id":"wall_front_right","piece":"wall_earthen_stone","facing":"front-right","cells":[[3,-2],[3,-1],[3,0],[3,1],[3,2]]},{"id":"wall_front_left","piece":"wall_earthen_stone","facing":"front-left","cells":[[-2,3],[-1,3],[0,3],[1,3],[2,3]]}]},"tavern_common_ashlar":{"schema":1,"bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x front-right, +y front-left.","back_corner":"[-3, -3] top of screen.","back-left":"x = -3","back-right":"y = -3","front-left":"y = 3","front-right":"x = 3"},"locks":["layer:floor","layer:wall"],"name":"tavern_common_ashlar","objects":[{"id":"floor","piece":"floor_earthen_ashlar","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall_earthen_ashlar","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall_earthen_ashlar","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]},{"id":"wall_front_right","piece":"wall_earthen_ashlar","facing":"front-right","cells":[[3,-2],[3,-1],[3,0],[3,1],[3,2]]},{"id":"wall_front_left","piece":"wall_earthen_ashlar","facing":"front-left","cells":[[-2,3],[-1,3],[0,3],[1,3],[2,3]]}]},"tavern_common_brick":{"schema":1,"bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x front-right, +y front-left.","back_corner":"[-3, -3] top of screen.","back-left":"x = -3","back-right":"y = -3","front-left":"y = 3","front-right":"x = 3"},"locks":["layer:floor","layer:wall"],"name":"tavern_common_brick","objects":[{"id":"floor","piece":"floor_earthen_brick","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall_earthen_brick","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall_earthen_brick","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]},{"id":"wall_front_right","piece":"wall_earthen_brick","facing":"front-right","cells":[[3,-2],[3,-1],[3,0],[3,1],[3,2]]},{"id":"wall_front_left","piece":"wall_earthen_brick","facing":"front-left","cells":[[-2,3],[-1,3],[0,3],[1,3],[2,3]]}]},"tavern_common_pine":{"schema":1,"bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x front-right, +y front-left.","back_corner":"[-3, -3] top of screen.","back-left":"x = -3","back-right":"y = -3","front-left":"y = 3","front-right":"x = 3"},"locks":["layer:floor","layer:wall"],"name":"tavern_common_pine","objects":[{"id":"floor","piece":"floor_earthen_pine","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall_earthen_pine","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall_earthen_pine","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]},{"id":"wall_front_right","piece":"wall_earthen_pine","facing":"front-right","cells":[[3,-2],[3,-1],[3,0],[3,1],[3,2]]},{"id":"wall_front_left","piece":"wall_earthen_pine","facing":"front-left","cells":[[-2,3],[-1,3],[0,3],[1,3],[2,3]]}]},"tavern_common_room":{"schema":1,"name":"tavern_common_room","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x front-right, +y front-left.","back_corner":"[-3, -3] top of screen.","back-left":"x = -3","back-right":"y = -3","front-left":"y = 3","front-right":"x = 3"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor_earthen_umber","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall_earthen_umber","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall_earthen_umber","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]},{"id":"wall_front_right","piece":"wall_earthen_umber","facing":"front-right","cells":[[3,-2],[3,-1],[3,0],[3,1],[3,2]]},{"id":"wall_front_left","piece":"wall_earthen_umber","facing":"front-left","cells":[[-2,3],[-1,3],[0,3],[1,3],[2,3]]}]},"tavern_common_umber":{"schema":1,"bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x front-right, +y front-left.","back_corner":"[-3, -3] top of screen.","back-left":"x = -3","back-right":"y = -3","front-left":"y = 3","front-right":"x = 3"},"locks":["layer:floor","layer:wall"],"name":"tavern_common_umber","objects":[{"id":"floor","piece":"floor_earthen_umber","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall_earthen_umber","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall_earthen_umber","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]},{"id":"wall_front_right","piece":"wall_earthen_umber","facing":"front-right","cells":[[3,-2],[3,-1],[3,0],[3,1],[3,2]]},{"id":"wall_front_left","piece":"wall_earthen_umber","facing":"front-left","cells":[[-2,3],[-1,3],[0,3],[1,3],[2,3]]},{"id":"torch_bl","piece":"wall_torch","facing":"back-left","cell":[-3,0]},{"id":"lamp_bl","piece":"wall_lamp","facing":"back-left","cell":[-3,2]},{"id":"torch_br","piece":"wall_torch","facing":"back-right","cell":[0,-3]},{"id":"lamp_br","piece":"wall_lamp","facing":"back-right","cell":[2,-3]},{"id":"shelf_bl","piece":"wall_shelf","facing":"back-left","cell":[-3,-2]},{"id":"shelf_floor","piece":"shelf_open","cell":[-1,1]},{"id":"bar","piece":"counter_corner","cell":[-2,-2]}]},"tavern_modular_bar":{"schema":1,"name":"tavern_modular_bar","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"carpet_left","piece":"carpet_round","cell":[-1,1]},{"id":"carpet_right","piece":"carpet_rect","cell":[1,1]},{"id":"bar_long","piece":"bar_run_x","cells":[[-2,-1],[-1,-1]]},{"id":"bar_elbow","piece":"bar_elbow","cell":[0,-1]},{"id":"bar_short","piece":"bar_run_y","cell":[0,-2]},{"id":"wall_back_right","piece":"wall","facing":"back-right","cells":[[-2,-3],[0,-3],[2,-3]]},{"id":"window_back_right","piece":"wall_window","facing":"back-right","cells":[[-1,-3],[1,-3]]},{"id":"wall_back_left","piece":"wall","facing":"back-left","cells":[[-3,-2],[-3,1],[-3,2]]},{"id":"window_back_left","piece":"wall_window","facing":"back-left","cells":[[-3,-1],[-3,0]]},{"id":"wall_front_right","piece":"wall","facing":"front-right","cells":[[3,-2],[3,1],[3,2]]},{"id":"window_front_right","piece":"wall_window","facing":"front-right","cells":[[3,-1],[3,0]]},{"id":"table_left","piece":"table_round_b","cell":[-1,1]},{"id":"chair_left_n","piece":"chair_b","facing":"front-left","cell":[-1,0]},{"id":"chair_left_w","piece":"chair_b","facing":"front-right","cell":[-2,1]},{"id":"chair_left_s","piece":"chair_b","facing":"back-right","cell":[-1,2]},{"id":"table_right","piece":"table_rect_b","cell":[1,1]},{"id":"chair_right_n","piece":"chair_b","facing":"front-left","cell":[1,0]},{"id":"chair_right_e","piece":"chair_b","facing":"back-left","cell":[2,1]},{"id":"chair_right_s","piece":"chair_b","facing":"back-right","cell":[1,2]}]},"tavern_proposal_a":{"schema":1,"name":"tavern_proposal_a","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east), atlas nw \u2014 tip cell (3,-3) stays empty so runs meet at the floor corner"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor_proposal_a","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall_proposal_a","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall_proposal_a","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]},{"id":"wall_front_right","piece":"wall_proposal_a","facing":"front-right","cells":[[3,-2],[3,-1],[3,0],[3,1],[3,2]]},{"id":"table_center","piece":"table_round_b","cell":[0,0]},{"id":"chair_n","piece":"chair_b","facing":"front-left","cell":[0,-1]},{"id":"chair_s","piece":"chair_b","facing":"back-right","cell":[0,1]},{"id":"chair_w","piece":"chair_b","facing":"front-right","cell":[-1,0]},{"id":"chair_e","piece":"chair_b","facing":"back-left","cell":[1,0]}]},"tavern_stone_ashlar":{"schema":1,"name":"tavern_stone_ashlar","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor_stone","fill":{"from":[-1,-1],"to":[1,1]}},{"id":"wall_back_right","piece":"wall_stone","facing":"back-right","cells":[[-1,-2],[0,-2],[1,-2]]},{"id":"wall_back_left","piece":"wall_stone","facing":"back-left","cells":[[-2,-1],[-2,0],[-2,1]]}]},"tavern_stone_cobble":{"schema":1,"name":"tavern_stone_cobble","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor_stone_cobble","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall_stone_cobble","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall_stone_cobble","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]}]},"tavern_stone_comfy1":{"schema":1,"name":"tavern_stone_comfy1","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor_stone","fill":{"from":[-1,-1],"to":[1,1]}},{"id":"wall_back_right","piece":"wall_stone","facing":"back-right","cells":[[-1,-2],[0,-2],[1,-2]]},{"id":"wall_back_left","piece":"wall_stone","facing":"back-left","cells":[[-2,-1],[-2,0],[-2,1]]}]},"tavern_stone_floor_only":{"schema":1,"name":"tavern_stone_floor_only","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor"],"objects":[{"id":"floor","piece":"floor_stone","fill":{"from":[-2,-2],"to":[2,2]}}]},"tavern_stone_keeper":{"schema":1,"name":"tavern_stone_keeper","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor_stone","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall_stone_comfy","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall_stone_comfy","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]}]},"tavern_stone_large":{"schema":1,"name":"tavern_stone_large","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor_stone_large","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall_stone_large","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall_stone_large","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]}]},"tavern_stone_plaster":{"schema":1,"name":"tavern_stone_plaster","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor_stone","fill":{"from":[-1,-1],"to":[1,1]}},{"id":"wall_back_right","piece":"wall","facing":"back-right","cells":[[-1,-2],[0,-2],[1,-2]]},{"id":"wall_back_left","piece":"wall","facing":"back-left","cells":[[-2,-1],[-2,0],[-2,1]]}]},"tavern_stone_wood_pa":{"schema":1,"name":"tavern_stone_wood_pa","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor_stone","fill":{"from":[-1,-1],"to":[1,1]}},{"id":"wall_back_right","piece":"wall_proposal_a","facing":"back-right","cells":[[-1,-2],[0,-2],[1,-2]]},{"id":"wall_back_left","piece":"wall_proposal_a","facing":"back-left","cells":[[-2,-1],[-2,0],[-2,1]]}]},"tavern_stone_worn":{"schema":1,"name":"tavern_stone_worn","bounds":{"min":-3,"max":3},"orientation":{"cell":"[x, y] grid cell. +x runs toward the front-right of the screen, +y toward the front-left.","back_corner":"[-3, -3] is the top corner of the screen.","back-left":"wall side on the grid line x = -3 (left on screen, formerly called W)","back-right":"wall side on the grid line y = -3 (right on screen, formerly called N)","front-left":"open side on the grid line y = 3 (south; camera looks in)","front-right":"wall side on the grid line x = 3 (east)"},"locks":["layer:floor","layer:wall"],"objects":[{"id":"floor","piece":"floor_stone_worn","fill":{"from":[-2,-2],"to":[2,2]}},{"id":"wall_back_right","piece":"wall_stone_worn","facing":"back-right","cells":[[-2,-3],[-1,-3],[0,-3],[1,-3],[2,-3]]},{"id":"wall_back_left","piece":"wall_stone_worn","facing":"back-left","cells":[[-3,-2],[-3,-1],[-3,0],[-3,1],[-3,2]]}]}},Le= {
        default: "tavern",
        levels: Ee
    },
    // Cache-bust atlases with the same token as the shell scripts. JS-only
    // ?v= bumps do not invalidate PNG caches, so Klaus can keep seeing old walls.
    // missingPreviews2: floor* thumbs always fetch (Floor/All was blank for
    // stone family). Keeps phoneDockCompact1 UI + floor_stone_fix_* in F.
    // lazyAtlas2: scene-only boot; heavy wall sheets still wait for a narrowed
    // set (paired walls are ~41 MiB and crashed phones on All).
    AV = "missingPreviews2",
    S = e => `./atlases/${e}.png?v=${AV}`,
    F = {
        floor: {
            src: S("floor"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_stone: {
            src: S("floor_stone"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_stone_large: {
            src: S("floor_stone_large"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_stone_cobble: {
            src: S("floor_stone_cobble"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_stone_worn: {
            src: S("floor_stone_worn"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_stone_fix_a: {
            src: S("floor_stone_fix_a"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_stone_fix_b: {
            src: S("floor_stone_fix_b"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_stone_fix_c: {
            src: S("floor_stone_fix_c"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_earthen_stone: {
            src: S("floor_earthen_stone"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_earthen_wood: {
            src: S("floor_earthen_wood"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_earthen_umber: {
            src: S("floor_earthen_umber"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_earthen_ashlar: {
            src: S("floor_earthen_ashlar"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_earthen_brick: {
            src: S("floor_earthen_brick"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_earthen_pine: {
            src: S("floor_earthen_pine"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_wood_b: {
            src: S("floor_wood_b"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        floor_pa: {
            src: S("floor_pa"),
            cw: 256,
            ch: 128,
            dx: -128,
            dy: -64
        },
        carpet: {
            src: S("carpet"),
            cw: 768,
            ch: 384,
            dx: -384,
            dy: -192
        },
        wall: {
            src: S("wall"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_stone: {
            src: S("wall_stone"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_stone_large: {
            src: S("wall_stone_large"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_stone_cobble: {
            src: S("wall_stone_cobble"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_stone_worn: {
            src: S("wall_stone_worn"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_stone_comfy: {
            src: S("wall_stone_comfy"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_ashlar: {
            src: S("wall_ashlar"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_paired: {
            src: S("wall_paired"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_door: {
            src: S("wall_door"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_earthen: {
            src: S("wall_earthen"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_earthen_stone: {
            src: S("wall_earthen_stone"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_earthen_umber: {
            src: S("wall_earthen_umber"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_earthen_ashlar: {
            src: S("wall_earthen_ashlar"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_earthen_brick: {
            src: S("wall_earthen_brick"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_earthen_pine: {
            src: S("wall_earthen_pine"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_mud_brick_sun_dried_ochre: {
            src: S("wall_mud_brick_sun_dried_ochre"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_mud_brick_handmade_irregular: {
            src: S("wall_mud_brick_handmade_irregular"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_mud_brick_weathered_wash: {
            src: S("wall_mud_brick_weathered_wash"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_mud_brick_chunky_cellar: {
            src: S("wall_mud_brick_chunky_cellar"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_mud_brick_pale_dusty_clay: {
            src: S("wall_mud_brick_pale_dusty_clay"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_mud_brick_reddish_mud: {
            src: S("wall_mud_brick_reddish_mud"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_mud_brick_cool_gray_brown: {
            src: S("wall_mud_brick_cool_gray_brown"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_mud_brick_flat_pixel_clay: {
            src: S("wall_mud_brick_flat_pixel_clay"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_pa: {
            src: S("wall_pa"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_corners: {
            src: S("wall_corners"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        wall_stone_corners: {
            src: S("wall_stone_corners"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        },
        counter: {
            src: S("counter"),
            cw: 256,
            ch: 240,
            dx: -128,
            dy: -177
        },
        prop: {
            src: S("prop"),
            cw: 256,
            ch: 200,
            dx: -128,
            dy: -137
        },
        prop_wood_b: {
            src: S("prop_wood_b"),
            cw: 256,
            ch: 200,
            dx: -128,
            dy: -137
        },
        // Tall wall mounts (shelf / torch / lamp) — wall-height cell, not furniture prop.
        wall_prop: {
            src: S("wall_prop"),
            cw: 256,
            ch: 328,
            dx: -128,
            dy: -265
        }
    };

function Ce(e) {
    return JSON.parse(JSON.stringify(e))
}

function Se(e, t) {
    return e + "," + t
}

function C(e) {
    if (e.cell) return [
        [e.cell[0], e.cell[1]]
    ];
    if (e.cells) return e.cells.map(e => [e[0], e[1]]);
    if (e.fill) {
        const [t, l] = e.fill.from, [n, r] = e.fill.to, o = [];
        for (let e = Math.min(l, r); e <= Math.max(l, r); e++)
            for (let l = Math.min(t, n); l <= Math.max(t, n); l++) o.push([l, e]);
        return o
    }
    return []
}

function canonicalLayer(e) {
    return "counter" === e || "prop" === e ? "object" : e || ""
}

function canonicalLock(e) {
    return e.startsWith("layer:") ? "layer:" + canonicalLayer(e.slice(6)) : e
}

function layerLabel(e) {
    return "all" === e ? "All" : g.layer_labels?.[e] || layerLabels[e] || e
}

function _(e, t) {
    return canonicalLayer(e.layer || t.pieces[e.piece]?.layer || "")
}

function te(e, t, l, n) {
    if (e.facings) return e.facings[t || ""] || null;
    if ("periodic" === e.atlas) {
        const t = e.period || 4;
        return [(l % t + t) % t, (n % t + t) % t]
    }
    return e.atlas ?? null
}

function wallEdgeToken(e, t) {
    return "wall" === e.layer && e.facings ? String(t || "") : "*"
}

function occupancyKey(e, t, l, n, r) {
    return {
        stack: e,
        x: t,
        y: l,
        edge: wallEdgeToken(n, r)
    }
}

function occupancyConflicts(e, t) {
    return e.stack === t.stack && e.x === t.x && e.y === t.y && ("*" === e.edge || "*" === t.edge || e.edge === t.edge)
}

function J(e, t) {
    const l = [],
        n = e.bounds.min,
        r = e.bounds.max,
        o = new Set,
        a = [];
    for (const c of e.objects) {
        o.has(c.id) && l.push("duplicate id " + c.id), o.add(c.id);
        const e = t.pieces[c.piece];
        if (!e) {
            l.push(c.id + ": unknown piece " + c.piece);
            continue
        }
        e.facings && !e.facings[c.facing || ""] && l.push(c.id + ": needs facing in " + Object.keys(e.facings).join("/")), !e.facings && c.facing && l.push(c.id + ": piece has no facing variants");
        const i = _(c, t);
        c.layer && !t.layers.includes(c.layer) && l.push(c.id + ": unknown layer " + c.layer);
        const s = C(c);
        s.length || l.push(c.id + ": no cells");
        for (const [eX, eY] of s) {
            (eX < n || eX > r || eY < n || eY > r) && l.push(c.id + ": cell [" + eX + "," + eY + "] outside bounds");
            const k = occupancyKey(i, eX, eY, e, c.facing),
                hit = a.find(e => occupancyConflicts(k, e.key));
            hit && l.push(c.id + ": cell [" + eX + "," + eY + "] already used by " + hit.id), a.push({
                key: k,
                id: c.id
            })
        }
    }
    return l
}

function ne(e, t) {
    const l = t.layers,
        n = [];
    for (const l of e.objects) {
        const e = t.pieces[l.piece];
        if (!e) continue;
        const r = _(l, t);
        for (const [t, o] of C(l)) {
            const a = te(e, l.facing, t, o);
            a && n.push({
                id: l.id,
                piece: l.piece,
                layer: r,
                paint: e.layer,
                artLayer: e.tileset || e.layer,
                x: t,
                y: o,
                atlas: a
            })
        }
    }
    return n.sort((e, t) => l.indexOf(e.layer) - l.indexOf(t.layer)), n
}

function M(e, t, l) {
    const n = (e.locks || []).map(canonicalLock);
    return n.includes(l.id) || n.includes("layer:" + _(l, t))
}

function Ne(e, t) {
    const l = new Set(e.objects.map(e => e.id));
    if (!l.has(t)) return t;
    let n = 2;
    for (; l.has(t + "_" + n);) n++;
    return t + "_" + n
}

function re(e, t, l) {
    return C(e).some(e => e[0] === t && e[1] === l)
}

function oe(e, t) {
    delete e.cell, delete e.fill, e.cells = t
}

function le(e, t, l, n, r) {
    if (r && (r = canonicalLayer(r)), r && !t.layers.includes(r)) throw new Error("unknown layer " + r);
    const o = [];
    let a = !1;
    for (const c of e.objects.slice()) {
        if (!re(c, l, n)) continue;
        const i = _(c, t);
        if (r && i !== r) continue;
        if ("floor" === i && "floor" !== r) continue;
        if (M(e, t, c)) {
            if (r) throw new Error(c.id + " is locked");
            a = !0;
            continue
        }
        const s = C(c);
        1 === s.length ? (e.objects.splice(e.objects.indexOf(c), 1), e.locks = (e.locks || []).filter(e => e !== c.id)) : oe(c, s.filter(e => !(e[0] === l && e[1] === n))), o.push(c.id)
    }
    if (!o.length) throw new Error("nothing to erase at [" + l + "," + n + "]" + (r ? " on layer " + r : "") + (a ? " (only locked objects are there)" : ""));
    return o
}

function Q(e, t, l, n, r) {
    return e.piece === l && e.facing === n && _(e, t) === r
}

function Me(e, t, l, n, r, o, a, c) {
    const i = t.pieces[l];
    if (!i) throw new Error("unknown piece " + l);
    if (c && (c = canonicalLayer(c)), c && !t.layers.includes(c)) throw new Error("unknown layer " + c);
    const s = c || i.layer,
        d = "floor" === i.layer && "floor" === s;
    if ((e.locks || []).map(canonicalLock).includes("layer:" + s) && !d) throw new Error("layer " + s + " is locked");
    const f = o || void 0,
        newKey = occupancyKey(s, n, r, i, f);
    for (const obj of e.objects.slice()) {
        if (!re(obj, n, r) || _(obj, t) !== s) continue;
        if (Q(obj, t, l, f, s)) return obj.id;
        const other = t.pieces[obj.piece],
            otherKey = occupancyKey(s, n, r, other, obj.facing);
        if (!occupancyConflicts(newKey, otherKey)) continue;
        if (M(e, t, obj) && !d) throw new Error(obj.id + " is locked");
        if (C(obj).length === 1) {
            e.objects.splice(e.objects.indexOf(obj), 1);
            e.locks = (e.locks || []).filter(lock => lock !== obj.id);
        } else oe(obj, C(obj).filter(([cx, cy]) => cx !== n || cy !== r));
    }
    let u = null;
    if (a) {
        const n = e.objects.find(e => e.id === a);
        if (n) {
            if (n.piece !== l) throw new Error(a + " is a " + n.piece + ", not " + l);
            if (_(n, t) !== s) throw new Error(a + " is on " + _(n, t) + ", not " + s);
            if (M(e, t, n)) throw new Error(a + " is locked");
            u = n
        }
    } else u = e.objects.find(n => Q(n, t, l, f, s) && (d || !M(e, t, n)) && !n.fill) || null;
    if (u) return oe(u, C(u).concat([
        [n, r]
    ])), u.id;
    const h = {
        id: a || Ne(e, l),
        piece: l
    };
    return f && (h.facing = f), s !== i.layer && (h.layer = s), h.cell = [n, r], e.objects.push(h), h.id
}


function nextFacing(piece, current) {
    const variants = piece && piece.facings ? Object.keys(piece.facings) : [];
    if (variants.length < 2) throw new Error("this piece has no rotated variants; rotating it needs new art");
    const i = variants.indexOf(current || "");
    return i < 0 ? variants[0] : variants[(i + 1) % variants.length]
}

function rotateObject(level, catalog, id) {
    const obj = level.objects.find(o => o.id === id);
    if (!obj) throw new Error("unknown object " + id);
    if (M(level, catalog, obj)) throw new Error(id + " is locked");
    const piece = catalog.pieces[obj.piece];
    if (!piece) throw new Error(id + ": unknown piece " + obj.piece);
    return obj.facing = nextFacing(piece, obj.facing), obj.facing
}

function Oe(e, t, l) {
    if ("put" === l.verb) return Me(e, t, l.piece, l.x, l.y, l.facing, l.id, l.layer);
    if ("erase" === l.verb) return le(e, t, l.x, l.y, l.layer);
    if ("rotate" === l.verb) return rotateObject(e, t, l.target);
    if ("unlock" === l.verb) {
        const t = e.locks || [],
            n = canonicalLock(l.target),
            r = t.findIndex(e => canonicalLock(e) === n);
        if (r < 0) throw new Error(l.target + " is not locked");
        return t.splice(r, 1), e.locks = t, null
    }
    if ("lock" === l.verb) {
        e.locks = e.locks || [];
        const t = canonicalLock(l.target);
        return e.locks.some(e => canonicalLock(e) === t) || e.locks.push(t), null
    }
    throw new Error("unknown verb " + l.verb)
}

function ce(e) {
    return "put" === e.verb ? "put " + e.piece + " " + e.x + " " + e.y + (e.facing ? " --facing " + e.facing : "") + (e.layer ? " --layer " + e.layer : "") + (e.id ? " --id " + e.id : "") : "erase" === e.verb ? "erase " + e.x + " " + e.y + (e.layer ? " --layer " + e.layer : "") : e.verb + " " + e.target
}

function U(e, t, l) {
    const n = Ce(e);
    for (let e = 0; e < l.length; e++) try {
        Oe(n, t, l[e])
    } catch (t) {
        return {
            level: n,
            error: t instanceof Error ? t.message : String(t),
            failedAt: e
        }
    }
    return {
        level: n,
        error: null,
        failedAt: -1
    }
}

function Te(e, t) {
    return ["# level: " + e].concat(t.map(ce)).join("\n") + "\n"
}

function ee(e) {
    const t = {};
    for (let l = 0; l < e.length; l++) {
        const n = e[l];
        if (!n.startsWith("--")) return {
            flags: t,
            error: "unexpected token " + n
        };
        const r = n.slice(2),
            o = e[l + 1];
        if (!r || void 0 === o || o.startsWith("--")) return {
            flags: t,
            error: "missing value for --" + r
        };
        t[r] = o, l++
    }
    return {
        flags: t
    }
}

function Pe(e, t) {
    if (e.startsWith("#")) {
        const t = e.match(/^#\s*level:\s*(.+)$/);
        return t ? {
            levelName: t[1].trim()
        } : {}
    }
    const l = e.split(/\s+/),
        n = l[0];
    if ("put" === n) {
        if (l.length < 4) return {
            error: "line " + t + ": put needs piece, x, and y"
        };
        const e = l[1],
            n = Number(l[2]),
            r = Number(l[3]);
        if (!Number.isInteger(n) || !Number.isInteger(r)) return {
            error: "line " + t + ": put coordinates must be integers"
        };
        const o = ee(l.slice(4));
        if (o.error) return {
            error: "line " + t + ": " + o.error
        };
        const a = Object.keys(o.flags).filter(e => "facing" !== e && "id" !== e && "layer" !== e);
        if (a.length) return {
            error: "line " + t + ": unknown flag --" + a[0]
        };
        const c = {
            verb: "put",
            piece: e,
            x: n,
            y: r
        };
        return o.flags.facing && (c.facing = o.flags.facing), o.flags.layer && (c.layer = o.flags.layer), o.flags.id && (c.id = o.flags.id), {
            op: c
        }
    }
    if ("erase" === n) {
        if (l.length < 3) return {
            error: "line " + t + ": erase needs x and y"
        };
        const e = Number(l[1]),
            n = Number(l[2]);
        if (!Number.isInteger(e) || !Number.isInteger(n)) return {
            error: "line " + t + ": erase coordinates must be integers"
        };
        const r = ee(l.slice(3));
        if (r.error) return {
            error: "line " + t + ": " + r.error
        };
        const o = Object.keys(r.flags).filter(e => "layer" !== e);
        if (o.length) return {
            error: "line " + t + ": unknown flag --" + o[0]
        };
        const a = {
            verb: "erase",
            x: e,
            y: n
        };
        return r.flags.layer && (a.layer = r.flags.layer), {
            op: a
        }
    }
    if ("lock" === n || "unlock" === n || "rotate" === n) {
        const e = l.slice(1).join(" ");
        return e ? {
            op: {
                verb: n,
                target: e
            }
        } : {
            error: "line " + t + ": " + n + " needs a target"
        }
    }
    return {
        error: "line " + t + ": unknown verb " + n
    }
}

function Ae(e) {
    const t = [],
        l = [];
    let n = null;
    const r = e.split(/\r?\n/);
    for (let e = 0; e < r.length; e++) {
        const o = r[e].trim();
        if (!o) continue;
        const a = Pe(o, e + 1);
        a.error && l.push(a.error), a.levelName && (n && n !== a.levelName && l.push("line " + (e + 1) + ": script already names level " + n), n = a.levelName), a.op && t.push(a.op)
    }
    return !l.length && !t.length && l.push("Script has no edits."), {
        levelName: n,
        ops: t,
        errors: l
    }
}
const g = _e,
    E = Le,
    B = 252,
    j = 126,
    Be = {
        floor: "#ffffff",
        carpet: "#ff96c8",
        wall: "#78c8ff",
        counter: "#ffd250",
        prop: "#96ff96",
        object: "#96ff96",
        item: "#ffb060"
    },
    s = e => {
        const t = document.getElementById(e);
        if (!t) throw new Error("missing #" + e);
        return t
    },
    // ScenePersist is loaded by pages_shell.html before this module. Fallback
    // keeps unit/offline hosts working if the classic script is missing.
    SP = (typeof globalThis !== "undefined" && globalThis.ScenePersist) || {
        loadOps: (store, name) => {
            try {
                const raw = store.getItem("tilelab.ops.v1:" + name);
                if (!raw) return [];
                const parsed = JSON.parse(raw);
                return Array.isArray(parsed) ? parsed : []
            } catch {
                return []
            }
        },
        saveOps: (store, name, groups) => {
            try {
                store.setItem("tilelab.ops.v1:" + name, JSON.stringify(groups || []))
            } catch {}
        },
        resolveBase: (store, name, levels) => {
            try {
                const raw = store.getItem("tilelab.base.v1:" + name);
                if (!raw) return levels[name];
                const parsed = JSON.parse(raw);
                return parsed && parsed.objects ? parsed : levels[name]
            } catch {
                return levels[name]
            }
        },
        pinCatalogIfNeeded: (store, name, catalogLevel) => {
            if (!catalogLevel) return !1;
            try {
                if (store.getItem("tilelab.base.v1:" + name)) return !1;
                const pinned = JSON.parse(JSON.stringify(catalogLevel));
                pinned.name = name;
                store.setItem("tilelab.base.v1:" + name, JSON.stringify(pinned));
                return !0
            } catch {
                return !1
            }
        },
        bakeScene: (store, name, resolved) => {
            const pinned = JSON.parse(JSON.stringify(resolved));
            pinned.name = name;
            try {
                store.setItem("tilelab.base.v1:" + name, JSON.stringify(pinned));
                store.setItem("tilelab.ops.v1:" + name, "[]")
            } catch {}
            return pinned
        },
        resetToCatalog: (store, name) => {
            try {
                store.removeItem("tilelab.ops.v1:" + name);
                store.removeItem("tilelab.base.v1:" + name)
            } catch {}
        },
        hasPinnedBase: (store, name) => {
            try {
                return !!store.getItem("tilelab.base.v1:" + name)
            } catch {
                return !1
            }
        },
        levelLabel: (name, store) => {
            try {
                return store.getItem("tilelab.base.v1:" + name) ? name + " (saved)" : name
            } catch {
                return name
            }
        }
    },
    l = {
        levelName: E.default,
        groups: [],
        sel: null,
        mode: "select",
        piece: null,
        layer: "object",
        facing: "",
        grid: !0,
        zoom: "fit",
        panMode: !1,
        multiMode: !1,
        selection: [],
        marquee: null,
        dragMove: null,
        groupMovePick: !1,
        move: null,
        view: "all",
        // Objects first; phone dock keeps Place/Erase on screen while the rail
        // opens. Material sets use a select once Floor/Wall is chosen.
        pieceFolder: "object",
        pieceSet: "all",
        pieceSub: "all",
        pieceQuery: ""
    },
    MATERIAL_SETS = [{
        id: "wood",
        label: "Wood"
    }, {
        id: "stone",
        label: "Stone"
    }, {
        id: "basement",
        label: "Basement"
    }, {
        id: "umber",
        label: "Umber"
    }, {
        id: "ashlar",
        label: "Ashlar"
    }, {
        id: "brick",
        label: "Brick"
    }, {
        id: "pine",
        label: "Pine"
    }, {
        id: "proposal_a",
        label: "Proposal A"
    }],
    OBJECT_SUBS = [{
        id: "bar",
        label: "Bar"
    }, {
        id: "counter",
        label: "Counter"
    }, {
        id: "furniture",
        label: "Furniture"
    }],
    ZOOM_MIN = 0.15,
    ZOOM_MAX = 4,
    ZOOM_STEP = 1.25,
    PAN_SLOP = 8,
    Y = {},
    atlasPending = {},
    atlasFailed = new Set;
let k = E.levels[l.levelName];

function ensureAtlas(key) {
    if (!key || !F[key]) return Promise.resolve(null);
    if (Y[key]) return Promise.resolve(Y[key]);
    if (atlasFailed.has(key)) return Promise.resolve(null);
    if (atlasPending[key]) return atlasPending[key];
    atlasPending[key] = new Promise(resolve => {
        const img = new Image;
        img.onload = () => {
            Y[key] = img, delete atlasPending[key], resolve(img)
        }, img.onerror = () => {
            atlasFailed.add(key), delete atlasPending[key], console.warn("atlas failed", key), resolve(null)
        }, img.src = F[key].src
    });
    return atlasPending[key]
}

function atlasKeysForLevel(level) {
    const keys = new Set(["floor", "wall", "prop", "prop_wood_b", "carpet", "counter"]);
    for (const obj of level && level.objects || []) {
        const piece = g.pieces[obj.piece];
        if (!piece) continue;
        const ts = piece.tileset || piece.layer;
        ts && keys.add(ts);
        const strip = CORNER_STRIP[ts];
        strip && keys.add(strip)
    }
    return keys
}

function currentLevelForArt() {
    const applied = U(D(), g, X());
    return applied.error ? D() || E.levels[l.levelName] : applied.level
}
const X = () => l.groups.flat(),
    // Prefer a phone-pinned base so catalog republishes (after merges) do not
    // reset the scene under outstanding edits.
    catalogBase = e => E.levels[e],
    D = () => {
        const e = SP.resolveBase(localStorage, l.levelName, E.levels) || catalogBase(l.levelName),
            t = catalogBase(l.levelName);
        // Pinned bases from older sessions must still expose bounds or the
        // isometric Cells panel never lays out (and overflow clips it away).
        let base = e && e.bounds || !t ? e : Object.assign({}, e, {
            bounds: t.bounds,
            orientation: e.orientation || t.orientation
        });
        // Picker default: catalog layer locks must not block place / erase /
        // rotate. Explicit lock ops still apply on top of this unlocked base.
        if (base && (base.locks || []).length) base = Object.assign({}, base, {
            locks: []
        });
        return base
    },
    I = () => {
        const e = D();
        if (!e || !e.bounds) throw new Error("level bounds missing for " + l.levelName);
        return e.bounds
    },
    N = (e, t) => [126 * (e - t), 63 * (e + t)];

function y(e, t) {
    const l = s("msg");
    l.textContent = e || "", l.className = t || ""
}

function O() {
    SP.saveOps(localStorage, l.levelName, l.groups)
}

function ae(e) {
    return SP.loadOps(localStorage, e)
}

function refreshLevelOptions() {
    const e = s("levelSel"),
        t = l.levelName;
    e.innerHTML = "";
    for (const n of Object.keys(E.levels)) e.append(new Option(SP.levelLabel(n, localStorage), n));
    e.value = t
}

function se() {
    const e = U(D(), g, X());
    if (e.error) return e.error;
    const t = J(e.level, g);
    return t.length ? t[0] : (k = e.level, null)
}

function L(e) {
    const t = U(D(), g, X().concat(e));
    if (t.error) return y(t.error, "bad"), !1;
    const n = J(t.level, g);
    return n.length ? (y(n[0], "bad"), !1) : (SP.pinCatalogIfNeeded(localStorage, l.levelName, catalogBase(l.levelName)), l.groups.push(e), O(), refreshLevelOptions(), !0)
}

function keepScene() {
    const e = se();
    if (e) return y(e, "bad"), !1;
    SP.bakeScene(localStorage, l.levelName, k), l.groups = [], O(), refreshLevelOptions(), x("Kept this scene on this phone. Catalog merges will not reset it. Copy level JSON when you want it in git.");
    return !0
}

function resetSceneToCatalog() {
    SP.resetToCatalog(localStorage, l.levelName), l.groups = [], l.sel = null, l.move = null, clearSelection(), s("moveBanner").hidden = !0, refreshLevelOptions(), K(), q(), P(), y("Reset " + l.levelName + " to the latest published catalog.", "ok")
}
const w = s("iso"),
    de = w.getContext("2d");
if (!de) throw new Error("canvas unavailable");
const h = de;
let v = {
    minX: 0,
    minY: 0,
    w: 1,
    h: 1
};

function K() {
    const e = I(),
        t = [
            [e.min, e.min],
            [e.max, e.min],
            [e.min, e.max],
            [e.max, e.max]
        ],
        l = [],
        n = [];
    for (const [e, r] of t) {
        const [t, o] = N(e, r);
        l.push(t), n.push(o)
    }
    v = {
        minX: Math.min(...l) - 150,
        minY: Math.min(...n) - 300,
        w: 0,
        h: 0
    }, v.w = Math.max(...l) + 150 - v.minX, v.h = Math.max(...n) + 90 - v.minY, w.width = Math.round(v.w), w.height = Math.round(v.h), fe()
}

function displayScale() {
    const e = w.getBoundingClientRect();
    return e.width > 0 ? e.width / v.w : 1
}

function numericZoom() {
    return "fit" === l.zoom ? displayScale() : l.zoom
}

function clampZoom(e) {
    return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, e))
}

function refreshZoomLabel() {
    const e = s("zoomLabel");
    // Show a percent only when zoomed; avoid a second "Fit" next to the Fit button.
    e && (e.textContent = "fit" === l.zoom ? "" : Math.round(100 * l.zoom) + "%");
    const t = s("zoomFitBtn");
    t && t.classList.toggle("on", "fit" === l.zoom);
    const n = s("panBtn");
    n && n.classList.toggle("on", !!l.panMode);
    const o = s("multiBtn");
    if (o) {
        o.classList.toggle("on", !!l.multiMode);
        o.setAttribute("aria-pressed", l.multiMode ? "true" : "false");
        // Keep the label "Multi" — swapping to "Multi on" reflows the header and shifts the picture.
        o.title = l.multiMode ? "Multi on: tap cells/objects to select, or drag a box" : "Marquee-select and drag-move objects";
    }
    const r = s("viewport");
    r && (r.classList.toggle("pan-mode", !!l.panMode), r.classList.toggle("multi-mode", !!l.multiMode && !l.panMode), r.classList.toggle("moving-sel", !!(l.dragMove && l.selection.length)));
    const status = document.getElementById("camStatus");
    if (status) {
        const active = !!(l.multiMode || l.panMode || l.selection.length || l.groupMovePick);
        status.classList.toggle("active", active);
        if (l.groupMovePick && l.selection.length) status.textContent = "Tap destination for " + l.selection.length + " selected.";
        else if (l.multiMode) status.textContent = l.selection.length ? "Multi: " + l.selection.length + " selected — Place / Move… / Erase." : "Multi: tap cells or objects (or drag a box).";
        else if (l.panMode) status.textContent = "Pan on: drag the picture to move the camera.";
        else if (l.selection.length) status.textContent = l.selection.length + " selected — Place / Move… / Erase.";
        else status.textContent = "";
    }
    // Do not rewrite #viewLegend here — long Multi copy reflows and shifts the viewport.
}

function refreshSelectionPanel() {
    const panel = s("selectionPanel");
    if (!panel) return;
    const active = !!(l.sel || l.selection.length || l.move);
    panel.hidden = !active;
    const placeBtn = document.getElementById("placeBtn");
    if (placeBtn) placeBtn.hidden = !("place" === l.mode && l.sel);
}

function placementKey(e) {
    return e.id + "|" + e.x + "|" + e.y + "|" + e.layer
}

function toSelItem(e) {
    const t = k.objects.find(t => t.id === e.id);
    return {
        id: e.id,
        x: e.x,
        y: e.y,
        piece: e.piece,
        layer: e.layer,
        facing: t && t.facing || ""
    }
}

function canMovePlacement(e) {
    const t = k.objects.find(t => t.id === e.id);
    return !!(t && !M(k, g, t))
}

function movableAt(e, t) {
    const n = [],
        r = new Set,
        o = e => {
            if (!canMovePlacement(e)) return;
            const t = toSelItem(e),
                o = placementKey(t);
            r.has(o) || (r.add(o), n.push(t))
        };
    for (const n of shownAt(e, t)) o(n);
    // Rug fringe only in Rugs view — on All it stole Multi taps from floor cells.
    if ("carpet" === l.view)
        for (const n of ne(k, g)) "carpet" === n.layer && carpetCovers(n.x, n.y, e, t) && o(n);
    return n
}

function floorCellItem(e, t) {
    const n = shownAt(e, t).find(e => "floor" === e.layer || "floor" === e.piece);
    if (!n) return emptyCellItem(e, t);
    const r = k.objects.find(e => e.id === n.id);
    return r && M(k, g, r) ? emptyCellItem(e, t) : toSelItem(n)
}

function emptyCellItem(e, t) {
    return {
        empty: !0,
        id: "cell:" + e + "," + t,
        x: e,
        y: t,
        piece: "",
        layer: "",
        facing: ""
    }
}

function isEmptySel(e) {
    return !!(e && e.empty)
}

function objectSelection() {
    return l.selection.filter(e => !isEmptySel(e))
}

function emptySelection() {
    return l.selection.filter(isEmptySel)
}

function hasEmptySelection() {
    return l.selection.some(isEmptySel)
}

function isSelected(e) {
    const t = placementKey(e);
    return l.selection.some(e => placementKey(e) === t)
}

function cellInSelection(e, t) {
    return l.selection.some(l => l.x === e && l.y === t || !isEmptySel(l) && "carpet" === l.layer && carpetCovers(l.x, l.y, e, t))
}

function selectionPivot() {
    const e = objectSelection();
    return l.sel && cellInSelection(l.sel[0], l.sel[1]) ? {
        x: l.sel[0],
        y: l.sel[1]
    } : e.length ? {
        x: e[0].x,
        y: e[0].y
    } : l.selection.length ? {
        x: l.selection[0].x,
        y: l.selection[0].y
    } : null
}

function setSelection(items, announce) {
    const seen = new Set;
    l.selection = [];
    for (const item of items) {
        const key = placementKey(item);
        seen.has(key) || (seen.add(key), l.selection.push(item))
    }
    refreshMultiBanner(), refreshZoomLabel();
    if (!1 !== announce) {
        const nObj = objectSelection().length,
            nEmpty = emptySelection().length;
        l.selection.length ? nEmpty && !nObj ? y("Selected " + nEmpty + " empty cell" + (1 === nEmpty ? "" : "s") + " — pick a piece and Place on cells.") : nEmpty ? y("Selected " + nObj + " object" + (1 === nObj ? "" : "s") + " + " + nEmpty + " empty cell" + (1 === nEmpty ? "" : "s") + ".") : y("Selected " + nObj + " object" + (1 === nObj ? "" : "s") + " — drag to move.") : y("Selection cleared.")
    }
}

function clearSelection() {
    l.selection = [], l.marquee = null, l.dragMove = null, l.groupMovePick = !1, refreshMultiBanner(), refreshZoomLabel(), z(), V()
}

function selectionCandidatesAt(e, t) {
    const n = g.layers;
    return movableAt(e, t).slice().sort((e, t) => n.indexOf(t.layer) - n.indexOf(e.layer))
}

function toggleSelectionAt(e, t) {
    if ("floor" === l.view) {
        const n = floorCellItem(e, t),
            r = placementKey(n);
        let o, a;
        isSelected(n) ? (o = l.selection.filter(e => placementKey(e) !== r), a = "Removed floor cell [" + e + ", " + t + "].") : (o = l.selection.concat([n]), a = "Added floor cell [" + e + ", " + t + "]."), setSelection(o, !1), y(a), l.sel = [e, t], P();
        return
    }
    const n = selectionCandidatesAt(e, t);
    if (!n.length) {
        const n = emptyCellItem(e, t),
            r = placementKey(n);
        let o, a;
        isSelected(n) ? (o = l.selection.filter(e => placementKey(e) !== r), a = "Removed empty cell [" + e + ", " + t + "].") : (o = l.selection.concat([n]), a = "Added empty cell [" + e + ", " + t + "]."), setSelection(o, !1), y(a), l.sel = [e, t], P();
        return
    }
    const r = n.filter(e => !isSelected(e));
    let o, a;
    if (r.length) {
        const e = r[0];
        o = l.selection.concat([e]), a = "Added " + e.id + (n.length > 1 ? " (" + (n.length - r.length + 1) + "/" + n.length + " on this cell)" : "") + "."
    } else {
        const e = placementKey(n[0]);
        o = l.selection.filter(t => placementKey(t) !== e), a = "Removed " + n[0].id + " from selection."
    }
    setSelection(o, !1), y(a || (o.length ? "Selected " + o.length + "." : "Selection cleared.")), l.sel = [e, t], P()
}

function collectInWorldRect(x0, y0, x1, y1) {
    const minX = Math.min(x0, x1),
        maxX = Math.max(x0, x1),
        minY = Math.min(y0, y1),
        maxY = Math.max(y0, y1),
        b = I(),
        found = [];
    for (let cy = b.min; cy <= b.max; cy++)
        for (let cx = b.min; cx <= b.max; cx++) {
            const [wx, wy] = N(cx, cy);
            if (wx < minX || wx > maxX || wy < minY || wy > maxY) continue;
            if ("floor" === l.view) {
                found.push(floorCellItem(cx, cy));
                continue
            }
            const mov = movableAt(cx, cy);
            if (mov.length)
                for (const p of mov) found.push(p);
            else found.push(emptyCellItem(cx, cy))
        }
    return found
}

function selectInWorldRect(e, t, n, r, o) {
    const a = collectInWorldRect(e, t, n, r);
    setSelection(o ? l.selection.concat(a) : a), P()
}

function refreshMultiBanner() {
    const e = s("multiBanner");
    if (!e) return refreshSelectionPanel();
    if (!l.selection.length) {
        l.groupMovePick = !1;
        e.hidden = !0;
        refreshSelectionPanel();
        return;
    }
    e.hidden = !1;
    const nObj = objectSelection().length,
        nEmpty = emptySelection().length,
        t = [...new Set(objectSelection().map(e => layerLabel(e.layer)))].join(", ");
    let summary;
    summary = nEmpty && !nObj ? nEmpty + " empty cell" + (1 === nEmpty ? "" : "s") : nEmpty ? nObj + " object" + (1 === nObj ? "" : "s") + " + " + nEmpty + " empty" : l.selection.length + " selected (" + t + ")", s("multiText").textContent = l.groupMovePick ? summary + " — tap the destination cell on the picture or grid." : summary + ". Place on cells, Move…, Erase, or Clear.";
    const n = s("multiMoveBtn");
    n && n.classList.toggle("on", !!l.groupMovePick);
    const placeBtn = s("multiPlaceBtn");
    placeBtn && (placeBtn.hidden = 0 === nEmpty);
    const eraseBtn = s("multiEraseBtn");
    eraseBtn && (eraseBtn.hidden = 0 === nObj);
    refreshSelectionPanel();
}

function eraseSelection() {
    const e = objectSelection();
    if (!e.length) return hasEmptySelection() ? (y("Empty cells have nothing to erase — Clear selection, or Place on them.", "bad"), !1) : !1;
    const t = e.length,
        n = e.map(e => ({
            verb: "erase",
            x: e.x,
            y: e.y,
            layer: e.layer
        }));
    return !!L(n) && (clearSelection(), x("Erased " + t + " selected object" + (1 === t ? "" : "s")), !0)
}

function placeOnEmptySelection() {
    if (!l.piece) return y("Pick a piece first.", "bad"), !1;
    const e = [],
        t = new Set;
    for (const n of emptySelection()) {
        const r = n.x + "," + n.y;
        t.has(r) || (t.add(r), e.push([n.x, n.y]))
    }
    if (!e.length) return y("No empty cells selected.", "bad"), !1;
    const n = Ce(k),
        r = [];
    for (const [t, o] of e) {
        const e = {
            facing: l.facing,
            layer: l.layer
        };
        if ("floor" !== l.piece) {
            e.id = Ne(n, l.piece);
            try {
                Me(n, g, l.piece, t, o, l.facing || void 0, e.id, l.layer)
            } catch (e) {
                return y(String(e.message || e), "bad"), !1
            }
        }
        r.push(Z(l.piece, t, o, e))
    }
    return !!L(r) && (clearSelection(), x("Placed " + l.piece + " on " + e.length + " cell" + (1 === e.length ? "" : "s")), !0)
}

function commitSelectionMove(e, t) {
    if (!e && !t) return !1;
    const n = objectSelection(),
        r = emptySelection();
    if (!n.length) {
        if (!r.length) return !1;
        return l.selection = l.selection.map(n => {
            const r = Object.assign({}, n, {
                x: n.x + e,
                y: n.y + t
            });
            return isEmptySel(n) && (r.id = "cell:" + r.x + "," + r.y), r
        }), l.sel && (l.sel = [l.sel[0] + e, l.sel[1] + t]), y("Moved " + r.length + " empty cell" + (1 === r.length ? "" : "s") + " by [" + e + "," + t + "]."), refreshMultiBanner(), P(), !0
    }
    const o = I();
    for (const r of n) {
        const a = r.x + e,
            c = r.y + t;
        if (a < o.min || a > o.max || c < o.min || c > o.max) return y("Move would leave the level bounds.", "bad"), !1
    }
    const a = n.map(e => ({
            verb: "erase",
            x: e.x,
            y: e.y,
            layer: e.layer
        })),
        c = n.map(n => Z(n.piece, n.x + e, n.y + t, {
            facing: n.facing,
            id: n.id,
            layer: n.layer
        }));
    return !!L(a.concat(c)) && (l.selection = l.selection.map(n => {
        const r = Object.assign({}, n, {
            x: n.x + e,
            y: n.y + t
        });
        return isEmptySel(n) && (r.id = "cell:" + r.x + "," + r.y), r
    }), l.sel && (l.sel = [l.sel[0] + e, l.sel[1] + t]), l.move = null, s("moveBanner").hidden = !0, x("Moved " + n.length + " object" + (1 === n.length ? "" : "s") + " by [" + e + "," + t + "]"), refreshMultiBanner(), !0)
}

function fe(anchor) {
    const e = s("viewport");
    let t, n, r, o;
    const a = w.getBoundingClientRect();
    if (a.width > 0 && a.height > 0) {
        const i = e.getBoundingClientRect();
        r = anchor ? anchor.clientX : i.left + e.clientWidth / 2, o = anchor ? anchor.clientY : i.top + e.clientHeight / 2, t = (r - a.left) * (w.width / a.width) + v.minX, n = (o - a.top) * (w.height / a.height) + v.minY
    }
    "fit" === l.zoom ? (w.style.width = "100%", w.style.height = "auto") : (w.style.width = v.w * l.zoom + "px", w.style.height = v.h * l.zoom + "px"), refreshZoomLabel();
    if (void 0 === t) return;
    const c = () => {
        const i = w.getBoundingClientRect();
        if (!i.width || !i.height) return;
        const a = (t - v.minX) * (i.width / w.width),
            c = (n - v.minY) * (i.height / w.height);
        e.scrollLeft += i.left + a - r, e.scrollTop += i.top + c - o
    };
    c(), requestAnimationFrame(c)
}

function setZoom(e, t) {
    if ("fit" === e) {
        l.zoom = "fit", fe(t);
        if (!t) {
            const n = s("viewport");
            n.scrollLeft = 0, n.scrollTop = 0
        }
        return
    }
    l.zoom = clampZoom(e), fe(t)
}

function zoomBy(e, t) {
    setZoom(numericZoom() * e, t || null)
}

function clientToWorld(e, t) {
    const n = w.getBoundingClientRect();
    return n.width && n.height ? {
        x: (e - n.left) * (w.width / n.width) + v.minX,
        y: (t - n.top) * (w.height / n.height) + v.minY
    } : null
}

function worldToCell(e, t) {
    return [Math.round((e / 126 + t / 63) / 2), Math.round((t / 63 - e / 126) / 2)]
}

// Corner L pieces use catalog atlas columns 4/5/6 (se_sw / sw_nw / ne_se).
// Thumbs use dedicated wall_corners / wall_stone_corners strips (one L each).
const CORNER_STRIP_COL = {
    4: 0,
    5: 1,
    6: 2
};
const CORNER_STRIP = {
    wall: "wall_corners",
    wall_stone: "wall_stone_corners"
};

function atlasInBounds(e, t, l) {
    if (!e || !t || !l || l.length < 2) return !1;
    const n = l[0] * e.cw,
        r = l[1] * e.ch;
    return n >= 0 && r >= 0 && n + e.cw <= t.width && r + e.ch <= t.height
}

function phaseAtlas(e, t, l, n) {
    // Paired timber/stone/PA sheets are 16 phase columns. Level coords stay
    // (facing, detail). Same formula as stone_wall_atlas_coord.
    const r = F[e],
        o = Y[e],
        a = "wall" === e || "wall_stone" === e || "wall_stone_comfy" === e || "wall_paired" === e || "wall_pa" === e;
    // Corner catalog cols (>= 4) are not on paired sheets.
    if (!r || !o || !a || !t || t[0] >= 4 || o.width < r.cw * 16) return t;
    const c = 4,
        i = (l % c + c) % c,
        s = (n % c + c) % c;
    return [i + s * c, t[0] * 2 + t[1]]
}

function resolveCornerStrip(e, t) {
    // Catalog corner cols 4/5/6 live on dedicated strips, not the straight sheet.
    const stripKey = CORNER_STRIP[e],
        stripCol = t && CORNER_STRIP_COL[t[0]];
    return null != stripKey && null != stripCol ? {
        layer: stripKey,
        atlas: [stripCol, 0]
    } : {
        layer: e,
        atlas: t
    }
}

function je(e, t, l, n, r, o) {
    const resolved = resolveCornerStrip(e, t);
    e = resolved.layer, t = resolved.atlas;
    const a = F[e],
        c = Y[e];
    if (!a || !c) return;
    const i = phaseAtlas(e, t, r, o);
    if (!atlasInBounds(a, c, i)) return;
    h.drawImage(c, i[0] * a.cw, i[1] * a.ch, a.cw, a.ch, Math.round(l + a.dx), Math.round(n + a.dy), a.cw, a.ch)
}

function H(e, t) {
    h.beginPath(), h.moveTo(e, t - 63), h.lineTo(e + 126, t), h.lineTo(e, t + 63), h.lineTo(e - 126, t), h.closePath()
}

function z() {
    h.imageSmoothingEnabled = !1, h.clearRect(0, 0, w.width, w.height), h.save(), h.translate(-v.minX, -v.minY);
    const e = g.layers,
        t = ne(k, g);
    // Pull in any scene atlas that is not loaded yet (place / level switch).
    const missing = new Set;
    for (const item of t) {
        item.artLayer && F[item.artLayer] && !Y[item.artLayer] && !atlasFailed.has(item.artLayer) && missing.add(item.artLayer);
        const strip = CORNER_STRIP[item.artLayer];
        strip && F[strip] && !Y[strip] && !atlasFailed.has(strip) && missing.add(strip)
    }
    missing.size && Promise.all([...missing].map(ensureAtlas)).then(() => z());
    t.sort((t, l) => ("floor" === t.paint ? 0 : "carpet" === t.paint ? 1 : 2) - ("floor" === l.paint ? 0 : "carpet" === l.paint ? 1 : 2) || t.x + t.y - (l.x + l.y) || t.x - l.x || e.indexOf(t.paint) - e.indexOf(l.paint));
    for (const e of t) {
        const [t, l] = N(e.x, e.y);
        je(e.artLayer, e.atlas, t, l, e.x, e.y)
    }
    if (l.grid) {
        const e = I();
        h.lineWidth = 2, h.font = "bold 16px system-ui", h.textAlign = "center";
        for (let t = e.min; t <= e.max; t++)
            for (let l = e.min; l <= e.max; l++) {
                const [e, n] = N(l, t);
                H(e, n), h.strokeStyle = "rgba(255,255,255,.35)", h.stroke();
                const r = l + "," + t,
                    o = h.measureText(r).width;
                h.fillStyle = "rgba(0,0,0,.55)", h.fillRect(e - o / 2 - 4, n - 20, o + 8, 20), h.fillStyle = "#fff", h.fillText(r, e, n - 5)
            }
    }
    const dx = l.dragMove && l.dragMove.dx || 0,
        dy = l.dragMove && l.dragMove.dy || 0;
    const strokeSelection = (atDx, atDy, style, dashed) => {
        h.lineWidth = 4, h.strokeStyle = style, dashed && h.setLineDash([10, 8]);
        for (const e of l.selection)
            if ("carpet" === e.layer)
                for (let t = -1; t <= 1; t++)
                    for (let n = -1; n <= 1; n++) {
                        const [r, o] = N(e.x + n + atDx, e.y + t + atDy);
                        H(r, o), h.stroke()
                    } else {
                        const [t, n] = N(e.x + atDx, e.y + atDy);
                        H(t, n), h.stroke()
                    }
        dashed && h.setLineDash([])
    };
    if (l.selection.length) strokeSelection(0, 0, "#7fd1ff", !1), (dx || dy) && strokeSelection(dx, dy, "#e8a64c", !0);
    else if (l.sel) {
        const [e, t] = N(l.sel[0], l.sel[1]);
        H(e, t), h.lineWidth = 5, h.strokeStyle = "#e8a64c", h.stroke()
    }
    if (l.move) {
        const [e, t] = N(l.move.x, l.move.y);
        H(e, t), h.lineWidth = 5, h.strokeStyle = "#7fd1ff", h.setLineDash([12, 8]), h.stroke(), h.setLineDash([])
    }
    if (l.marquee) {
        const e = l.marquee,
            t = Math.min(e.x0, e.x1),
            n = Math.min(e.y0, e.y1),
            r = Math.abs(e.x1 - e.x0),
            o = Math.abs(e.y1 - e.y0);
        h.fillStyle = "rgba(127,209,255,.15)", h.strokeStyle = "#7fd1ff", h.lineWidth = 2, h.setLineDash([6, 4]), h.fillRect(t, n, r, o), h.strokeRect(t, n, r, o), h.setLineDash([])
    }
    h.restore()
}

function carpetCovers(e, t, l, n) {
    return Math.abs(e - l) <= 1 && Math.abs(t - n) <= 1
}

function shownAt(e, t) {
    const n = ne(k, g);
    if (!l.view || "all" === l.view) return n.filter(l => l.x === e && l.y === t);
    if ("carpet" === l.view) {
        const l = new Set,
            r = [];
        for (const o of n) "carpet" === o.layer && carpetCovers(o.x, o.y, e, t) && !l.has(o.id) && (l.add(o.id), r.push(o));
        return r
    }
    return n.filter(n => n.x === e && n.y === t && n.layer === l.view)
}

function shortPiece(e) {
    return e.replace(/^(bar_|counter_|table_|carpet_|wall_)/, "").slice(0, 7)
}

const CELL_TW = 64,
    CELL_TH = 32;

function cellIso(e, t) {
    return [(e - t) * (CELL_TW / 2), (e + t) * (CELL_TH / 2)]
}

function q() {
    const e = I(),
        t = s("cells");
    t.innerHTML = "", t.style.gridTemplateColumns = "";
    const n = 22;
    let r = Infinity,
        o = -Infinity,
        a = Infinity,
        c = -Infinity;
    for (let t = e.min; t <= e.max; t++)
        for (let l = e.min; l <= e.max; l++) {
            const [e, i] = cellIso(l, t);
            e < r && (r = e), e > o && (o = e), i < a && (a = i), i > c && (c = i)
        }
    const i = n + CELL_TW / 2 - r,
        d = n + CELL_TH / 2 - a;
    t.style.width = o - r + CELL_TW + 2 * n + "px", t.style.height = c - a + CELL_TH + 2 * n + "px", t.style.setProperty("--cell-w", CELL_TW + "px"), t.style.setProperty("--cell-h", CELL_TH + "px");
    for (let n = e.min; n <= e.max; n++)
        for (let r = e.min; r <= e.max; r++) {
            const [e, o] = cellIso(r, n),
                a = document.createElement("button");
            a.type = "button", a.dataset.x = String(r), a.dataset.y = String(n), a.style.left = i + e - CELL_TW / 2 + "px", a.style.top = d + o - CELL_TH / 2 + "px", a.addEventListener("click", e => ge(r, n, e)), t.appendChild(a)
        }
    for (let n = e.min; n <= e.max; n++) {
        const [r, o] = cellIso(n, e.min),
            a = document.createElement("div");
        a.className = "axis", a.textContent = String(n), a.style.left = i + r + CELL_TW * .22 + "px", a.style.top = d + o - CELL_TH * .55 + "px", t.appendChild(a)
    }
    for (let n = e.min + 1; n <= e.max; n++) {
        const [r, o] = cellIso(e.min, n),
            a = document.createElement("div");
        a.className = "axis", a.textContent = String(n), a.style.left = i + r - CELL_TW * .22 + "px", a.style.top = d + o - CELL_TH * .55 + "px", t.appendChild(a)
    }
    const [u, m] = cellIso(e.max, e.min),
        p = document.createElement("div");
    p.className = "axis-caption", p.textContent = "x →", p.style.left = i + u + CELL_TW * .55 + "px", p.style.top = d + m + 2 + "px", t.appendChild(p);
    const [f, h] = cellIso(e.min, e.max),
        b = document.createElement("div");
    b.className = "axis-caption", b.textContent = "← y", b.style.left = i + f - CELL_TW * .7 + "px", b.style.top = d + h + 2 + "px", t.appendChild(b)
}

function V() {
    for (const e of s("cells").querySelectorAll("button")) {
        const t = Number(e.dataset.x),
            n = Number(e.dataset.y),
            r = shownAt(t, n),
            o = !l.view || "all" === l.view,
            a = o ? r.filter(e => "floor" !== e.piece).sort((e, t) => ("floor" === e.paint ? 0 : "carpet" === e.paint ? 1 : 2) - ("floor" === t.paint ? 0 : "carpet" === t.paint ? 1 : 2) || g.layers.indexOf(e.paint) - g.layers.indexOf(t.paint)).at(-1) : r[r.length - 1],
            c = ne(k, g).filter(e => e.x === t && e.y === n),
            i = c.some(e => "floor" === e.layer),
            s = c.some(e => "wall" === e.layer);
        e.className = (i || "floor" === l.view && r.length ? "floorc" : "") + (o && s || "wall" === l.view && r.length ? " wall" : "") + (r.length || i ? "" : " void"), cellInSelection(t, n) ? e.className += " multi" : l.sel && l.sel[0] === t && l.sel[1] === n && (e.className += " sel"), l.move && l.move.x === t && l.move.y === n && (e.className += " src"), e.textContent = o ? a ? shortPiece(a.piece) : i ? "floor" : "" : r.length && r.every(e => "carpet" === e.layer) ? r.length > 1 ? r.length + " rugs" : "rug" : r.length ? [...new Set(r.map(e => shortPiece(e.piece)))].join(" ") : i ? "floor" : "", e.style.color = a ? Be[a.paint || a.layer] : i ? "#e6d2b8" : "", e.title = r.length ? r.map(e => e.id).join(", ") : i ? "floor" : t + "," + n
    }
}

function R(e) {
    return (k.locks || []).some(t => canonicalLock(t) === "layer:" + canonicalLayer(e))
}

function Ie() {
    const e = s("cellObjs");
    if (e.innerHTML = "", !l.sel) {
        s("cellTitle").textContent = "Selection";
        refreshSelectionPanel();
        return;
    }
    const [t, n] = l.sel;
    s("cellTitle").textContent = "Selected cell [" + t + ", " + n + "]";
    refreshSelectionPanel();
    const r = shownAt(t, n);
    if (!r.length) {
        const r = ne(k, g).some(e => e.x === t && e.y === n && "floor" === e.layer);
        return void(e.textContent = r ? "The floor is still here." : l.view && "all" !== l.view ? "Nothing on the " + layerLabel(l.view) + " layer here." : "Empty (no floor).")
    }
    for (const l of r) {
        const r = k.objects.find(e => e.id === l.id);
        if (!r) continue;
        const o = M(k, g, r),
            a = document.createElement("div");
        a.className = "chip";
        const c = document.createElement("b");
        c.textContent = l.id;
        const i = document.createElement("span");
        i.className = "tag";
        const s = g.pieces[l.piece]?.layer,
            d = [];
        if (l.piece !== l.id && d.push(l.piece), o && l.layer !== s && d.push(layerLabel(l.layer)), r && r.facing && d.push(r.facing), (l.x !== t || l.y !== n) && d.push("at [" + l.x + ", " + l.y + "]"), i.textContent = d.join(" · "), i.textContent || (i.hidden = !0), a.append(c, i), o) {
            const e = document.createElement("span");
            e.className = "lock", e.textContent = "locked", a.append(e)
        } else {
            const e = document.createElement("button");
            e.type = "button", e.textContent = "Move", e.addEventListener("click", () => Re(l, r.facing || ""));
            a.append(e);
            const piece = g.pieces[l.piece];
            if (piece && piece.facings && Object.keys(piece.facings).length >= 2) {
                const rot = document.createElement("button");
                rot.type = "button", rot.textContent = "Rotate", rot.title = "Cycle facing (authored yaws only)";
                rot.addEventListener("click", () => {
                    L([{ verb: "rotate", target: l.id }]) && (() => {
                        const now = k.objects.find(o => o.id === l.id);
                        x("Rotated " + l.id + " -> " + ((now && now.facing) || "?"))
                    })()
                }), a.append(rot)
            }
            const t = document.createElement("button");
            t.type = "button", t.textContent = "Erase", t.addEventListener("click", () => {
                L([{
                    verb: "erase",
                    x: l.x,
                    y: l.y,
                    layer: l.layer
                }]) && x("Erased " + l.id + " at [" + l.x + ", " + l.y + "]")
            }), a.append(t)
        }
        e.append(a)
    }
}

function ze() {
    const panel = s("layerPanel"),
        e = s("layerPanelTitle"),
        t = s("layerPanelHelp"),
        n = s("layerPanelRows");
    if (!n) return;
    n.innerHTML = "";
    if (!l.sel) {
        e && (e.textContent = "Change layer");
        t && (t.textContent = "Tap a chair, carpet, or other piece in the room. Its layer buttons show up here.");
        if (panel) panel.hidden = !0;
        return;
    }
    const [r, o] = l.sel, a = shownAt(r, o).filter(e => "floor" !== e.piece);
    e && (e.textContent = "Change layer at [" + r + ", " + o + "]");
    if (a.length) {
        t && (t.textContent = "Changes this cell only. The picture stays the same, so a bar moved onto the floor still stands above the rug. This does not lift a chair off a rug.");
        for (const e of a) {
            const t = k.objects.find(t => t.id === e.id);
            if (!t) continue;
            const l = document.createElement("div");
            l.className = "layer-row";
            const r = document.createElement("div");
            r.className = "layer-name", r.textContent = e.id + (e.piece === e.id ? "" : " · " + e.piece);
            const o = document.createElement("div");
            o.className = "row", o.setAttribute("role", "group"), o.setAttribute("aria-label", "Layer for " + e.id);
            const a = M(k, g, t);
            for (const l of g.layers) {
                const n = document.createElement("button");
                n.type = "button";
                const r = R(l) && l !== e.layer;
                n.textContent = r ? layerLabel(l) + " locked" : layerLabel(l), l === e.layer && (n.className = "on"), n.disabled = a || r, n.addEventListener("click", () => {
                    if (l === e.layer) return;
                    const n = Z(e.piece, e.x, e.y, {
                        facing: t.facing,
                        id: 1 === C(t).length ? t.id : void 0,
                        layer: l
                    });
                    L([{
                        verb: "erase",
                        x: e.x,
                        y: e.y,
                        layer: e.layer
                    }, n]) && x("Moved " + e.id + " to the " + layerLabel(l) + " layer")
                }), o.append(n)
            }
            l.append(r, o), n.append(l)
        }
        if (panel) panel.hidden = !1;
    } else {
        t && (t.textContent = "Nothing here to move between layers. Tap a chair, or place a piece first.");
        // Hide empty change-layer chrome; selection panel already covers the cell.
        if (panel) panel.hidden = !0;
    }
}

function Re(e, t) {
    clearSelection(), l.multiMode = !1, l.panMode = !1, l.move = {
        x: e.x,
        y: e.y,
        piece: e.piece,
        layer: e.layer,
        id: e.id,
        facing: t || ""
    }, s("moveBanner").hidden = !1, s("moveText").textContent = "Moving " + e.id + " from [" + e.x + "," + e.y + "]: tap the target cell.", l.mode = "select", T(), refreshZoomLabel(), refreshSelectionPanel(), z(), V(), y("Moving " + e.id + " — tap the target cell on the picture or grid.")
}

function He() {
    l.move = null, s("moveBanner").hidden = !0, refreshSelectionPanel(), z(), V()
}

function paletteMayFetchAtlas(tileset) {
    // The "all pieces" palette used to kick ensureAtlas for every catalog
    // tileset (including 41 MiB paired walls). Only auto-fetch thumbs when
    // the folder/set is narrowed, or for the small core sheets.
    // Floor atlases are ~0.5 MiB each — always fetch so Floor/All (and the
    // All-pieces rail) is not empty brown cards for stone/earthen variants.
    if (tileset && 0 === tileset.indexOf("floor")) return !0;
    const core = {
        floor: 1,
        wall: 1,
        prop: 1,
        prop_wood_b: 1,
        carpet: 1,
        counter: 1,
        wall_corners: 1,
        wall_stone_corners: 1,
        wall_door: 1,
        wall_stone: 1,
        wall_prop: 1
    };
    if (core[tileset]) return !0;
    if ("all" === l.pieceFolder) return !1;
    if (("floor" === l.pieceFolder || "wall" === l.pieceFolder) && "all" === l.pieceSet) return !1;
    if ("object" === l.pieceFolder && "all" === l.pieceSub) return !1;
    return !0
}

function We(e, t, facingOverride, forceFetch) {
    const l = e.getContext("2d");
    if (!l) return;
    l.imageSmoothingEnabled = !1, l.clearRect(0, 0, 64, 64);
    const n = t.tileset || t.layer;
    let facing;
    if (facingOverride !== undefined && facingOverride !== null && facingOverride !== "") facing = facingOverride;
    else if (t.facings) facing = Object.keys(t.facings)[0];
    const a = te(t, facing, 0, 0);
    if (!a) return;
    // Palette thumbs load their own atlas on demand (never block boot).
    const stripKey = CORNER_STRIP[n],
        stripCol = CORNER_STRIP_COL[a[0]];
    const need = [];
    F[n] && !Y[n] && !atlasFailed.has(n) && need.push(n);
    null != stripKey && F[stripKey] && !Y[stripKey] && !atlasFailed.has(stripKey) && need.push(stripKey);
    if (need.length) {
        const fetchable = forceFetch ? need : need.filter(paletteMayFetchAtlas);
        if (!fetchable.length) return; // blank thumb until the user narrows the set
        return void Promise.all(fetchable.map(ensureAtlas)).then(() => We(e, t, facingOverride, forceFetch))
    }
    // One coherent L cell from the corner strip — never stack two facings.
    if (null != stripKey && null != stripCol && Y[stripKey] && F[stripKey]) {
        const r = Y[stripKey],
            o = F[stripKey];
        if (atlasInBounds(o, r, [stripCol, 0])) {
            const i = Math.min(64 / o.cw, 64 / o.ch),
                s = o.cw * i,
                u = o.ch * i;
            return void l.drawImage(r, stripCol * o.cw, 0, o.cw, o.ch, (64 - s) / 2, 64 - u, s, u)
        }
    }
    const r = Y[n],
        o = F[n];
    if (!r || !o) return;
    const c = phaseAtlas(n, a, 0, 0);
    if (!atlasInBounds(o, r, c)) return;
    const i = Math.min(64 / o.cw, 64 / o.ch),
        s = o.cw * i,
        u = o.ch * i;
    l.drawImage(r, c[0] * o.cw, c[1] * o.ch, o.cw, o.ch, (64 - s) / 2, 64 - u, s, u)
}

function pieceLabel(e) {
    const n = String(e || "").replace(/_/g, " ");
    // Unlabeled dining pieces are wood A; *_b are wood B.
    return "chair" === e || "table_round" === e || "table_rect" === e ? n + " a" : n
}

function materialSetOf(e, t) {
    const n = e || "",
        r = t && t.tileset || "";
    // Proposal A first, then common-room keeper looks, then basement mud-brick
    // keepers (#07 chunky shipping + plain variants), then stone/wood.
    if (n.indexOf("proposal_a") >= 0 || "floor_pa" === r || "wall_pa" === r) return "proposal_a";
    if (n.indexOf("umber") >= 0 || r.indexOf("umber") >= 0) return "umber";
    if (n.indexOf("earthen_ashlar") >= 0 || "floor_earthen_ashlar" === r || "wall_earthen_ashlar" === r) return "ashlar";
    if (n.indexOf("earthen_brick") >= 0 || "floor_earthen_brick" === r || "wall_earthen_brick" === r) return "brick";
    if (n.indexOf("earthen_pine") >= 0 || "floor_earthen_pine" === r || "wall_earthen_pine" === r) return "pine";
    if (n.indexOf("mud_brick") >= 0 || n.indexOf("earthen_stone") >= 0 || 0 === r.indexOf("wall_mud_brick") || "floor_earthen_stone" === r || "wall_earthen_stone" === r) return "basement";
    // Pre-keeper earthen timber packs with the umber common-room set.
    if (n.indexOf("earthen") >= 0 || 0 === r.indexOf("floor_earthen") || 0 === r.indexOf("wall_earthen")) return "umber";
    if (n.indexOf("stone") >= 0 || n.indexOf("ashlar") >= 0 || n.indexOf("comfy") >= 0 || "floor_stone" === r || "wall_stone" === r || "wall_stone_comfy" === r || "wall_ashlar" === r) return "stone";
    return t && ("floor" === t.layer || "wall" === t.layer) ? "wood" : ""
}

function objectSubOf(e, t) {
    return t && "object" === t.layer ? 0 === e.indexOf("bar_") ? "bar" : 0 === e.indexOf("counter_") ? "counter" : "furniture" : ""
}

function fillChipRow(e, t, n, r) {
    e.innerHTML = "";
    for (const o of t) {
        const a = document.createElement("button");
        a.type = "button", a.textContent = o.label, n === o.id && (a.className = "on"), a.addEventListener("click", () => r(o.id)), e.append(a)
    }
    scrollRowToOn(e, false);
}

function scrollRowToOn(row, center) {
    if (!row || row.clientWidth < 8) return;
    const on = row.querySelector("button.on");
    if (!on) return;
    // offsetLeft is relative to the nearest positioned ancestor, not this scroller.
    const rowBox = row.getBoundingClientRect();
    const onBox = on.getBoundingClientRect();
    const onL = onBox.left - rowBox.left + row.scrollLeft;
    const onR = onL + onBox.width;
    const low = Math.max(0, onR - row.clientWidth);
    const high = Math.max(0, onL);
    row.scrollLeft = center
        ? Math.max(0, onL - (row.clientWidth - onBox.width) / 2)
        : (low <= high ? low : high);
}

function fillSelect(e, t, n, r) {
    if (!e) return;
    e.innerHTML = "";
    for (const o of t) e.append(new Option(o.label, o.id));
    e.value = t.some(e => e.id === n) ? n : t[0] && t[0].id || "";
    e.onchange = () => r(e.value)
}

function refreshPieceFilters() {
    const e = s("pieceFolderRow");
    if (!e) return;
    fillChipRow(e, [{
        id: "all",
        label: "All"
    }, ...g.layers.map(e => ({
        id: e,
        label: layerLabel(e)
    }))], l.pieceFolder, e => {
        l.pieceFolder = e;
        if ("floor" === e || "wall" === e) {
            // Narrow to Wood by default so thumbs can load and the grid stays short.
            "all" === l.pieceSet && (l.pieceSet = "wood");
        } else l.pieceSet = "all";
        "object" !== e && (l.pieceSub = "all");
        refreshPieceFilters(), ue(), y("all" === e ? "Showing every piece." : "Folder: " + layerLabel(e))
    });
    const t = "floor" === l.pieceFolder || "wall" === l.pieceFolder,
        setSel = document.getElementById("pieceSetSel"),
        n = document.getElementById("pieceSetRow");
    // Prefer one compact <select> over a tall chip wall of material sets.
    // Hide the set control on All — mixing every material made a tall wall of thumbs.
    if (setSel) {
        setSel.hidden = !t;
        t ? ("all" === l.pieceSet && (l.pieceSet = "wood"), fillSelect(setSel, MATERIAL_SETS, l.pieceSet, e => {
            l.pieceSet = e, refreshPieceFilters(), ue(), y("Set: " + ((MATERIAL_SETS.find(t => t.id === e) || {}).label || e))
        })) : (l.pieceSet = "all", setSel.innerHTML = "")
    }
    n && (n.hidden = !0);
    const r = "all" === l.pieceFolder || "object" === l.pieceFolder,
        subSel = document.getElementById("pieceSubSel"),
        o = document.getElementById("pieceSubRow");
    if (subSel) {
        // On the phone rail, keep object group as a select when folder is Objects;
        // hide it for All (Find already spans groups).
        const showSub = "object" === l.pieceFolder;
        subSel.hidden = !showSub;
        showSub ? fillSelect(subSel, [{
            id: "all",
            label: "All objects"
        }, ...OBJECT_SUBS], l.pieceSub, e => {
            l.pieceSub = e, refreshPieceFilters(), ue(), y("all" === e ? "All objects." : "Group: " + ((OBJECT_SUBS.find(t => t.id === e) || {}).label || e))
        }) : (l.pieceSub = "all", subSel.innerHTML = "")
    }
    o && (o.hidden = !0)
}

function piecePassesFilters(e, t) {
    if (l.pieceQuery) {
        const q = String(l.pieceQuery).toLowerCase();
        if (String(e).toLowerCase().indexOf(q) < 0 && pieceLabel(e).toLowerCase().indexOf(q) < 0) return !1;
        return !0
    }
    return !("all" !== l.pieceFolder && t.layer !== l.pieceFolder || "all" !== l.pieceSet && materialSetOf(e, t) !== l.pieceSet || "all" !== l.pieceSub && objectSubOf(e, t) !== l.pieceSub)
}

function ue() {
    const e = s("palette");
    e.innerHTML = "";
    // Flat rail: folder + set/sub selects (and Find) replace section headers.
    const t = Object.entries(g.pieces).filter(([e, t]) => piecePassesFilters(e, t));
    if (!t.length) {
        const t = document.createElement("p");
        t.className = "legend", t.style.gridColumn = "1 / -1", t.textContent = "No pieces in this folder.", e.append(t)
    }
    for (const [n, o] of t) {
        const btn = document.createElement("button");
        btn.type = "button", l.piece === n && (btn.className = "on");
        const a = document.createElement("canvas");
        a.width = 64, a.height = 64;
        const thumbFacing = (l.piece === n && l.facing && o.facings && o.facings[l.facing]) ? l.facing : void 0;
        We(a, o, thumbFacing);
        const c = document.createElement("span");
        c.textContent = pieceLabel(n), btn.title = n, btn.append(a, c), btn.addEventListener("click", () => {
            // Phone dock: picking a thumb arms Place so Select/Place/Erase stay put.
            l.piece = n, l.layer = o.layer, l.mode = "place", T();
            const ts = o.tileset || o.layer,
                strip = CORNER_STRIP[ts],
                keys = [ts, strip].filter(key => key && F[key]);
            Promise.all(keys.map(ensureAtlas)).then(() => {
                pe(), G(), ue(), W();
                const e = R(l.layer),
                    floorPiece = "floor" === o.layer,
                    hasFacings = !!(o.facings && Object.keys(o.facings).length);
                y(floorPiece ? "Piece: floor. Tap a cell to paint the floor. Erase stays locked." : hasFacings ? "Piece: " + pieceLabel(n) + " — pick a facing in the submenu, then place." + (e ? " (layer locked)" : "") : "Piece: " + pieceLabel(n) + " on " + layerLabel(l.layer) + (e ? " (layer locked)" : ""), floorPiece ? void 0 : e ? "bad" : void 0)
            })
        }), e.append(btn)
    }
    scrollRowToOn(e, true);
    he(), W()
}

function W() {
    const e = s("pieceNote"),
        t = l.piece ? g.pieces[l.piece] : void 0;
    if (!e) return;
    if (!t) return void(e.textContent = "Pick a piece. Folders keep walls and floors in matching sets; Objects split Bar / Counter / Furniture.");
    const n = [t.note, t.art_facing ? "Drawn facing " + t.art_facing + "." : ""].filter(Boolean);
    l.layer && l.layer !== t.layer && n.push("Placing on the " + layerLabel(l.layer) + " layer."), e.textContent = n.join(" ") || "Places on the " + layerLabel(t.layer) + " layer."
}

function G() {
    const e = s("layerSel"),
        t = l.piece ? g.pieces[l.piece] : void 0;
    l.layer || (l.layer = t?.layer || "object"), e.innerHTML = "";
    for (const l of g.layers) {
        const n = [layerLabel(l)];
        t && l === t.layer && n.push("default"), R(l) && n.push("locked"), e.append(new Option(n.join(" · "), l))
    }
    g.layers.includes(l.layer) || (l.layer = t?.layer || g.layers[0]), e.value = l.layer
}

function pe() {
    const e = s("facingSel"),
        panel = s("facingPanel"),
        menu = s("facingMenu"),
        title = s("facingTitle"),
        help = s("facingHelp");
    e.innerHTML = "";
    if (menu) menu.innerHTML = "";
    const t = l.piece ? g.pieces[l.piece] : void 0,
        n = t?.facings ? Object.keys(t.facings) : [];
    if (!n.length) {
        if (panel) panel.hidden = !0;
        e.disabled = !0;
        const none = t?.art_facing ? "art faces " + t.art_facing : "art has one facing";
        return e.append(new Option("none (" + none + ")", "")), void(l.facing = "")
    }
    if (panel) panel.hidden = !1;
    e.disabled = !1;
    if (title) title.textContent = "Facing for " + l.piece;
    if (help) help.textContent = t.layer === "wall"
        ? "Each button is one room side. Corners: place both meeting facings on the tip cell (e.g. back-left + back-right on [-3,-3]). Same facing still replaces."
        : "Tap a facing, then place the piece on a cell.";
    n.includes(l.facing) || (l.facing = n[0]);
    for (const facing of n) {
        e.append(new Option(facing, facing));
        if (!menu) continue;
        const btn = document.createElement("button");
        btn.type = "button";
        if (l.facing === facing) btn.className = "on";
        const cv = document.createElement("canvas");
        cv.width = 64, cv.height = 64, We(cv, t, facing, !0);
        const label = document.createElement("span");
        label.textContent = facing;
        btn.append(cv, label);
        btn.addEventListener("click", () => {
            l.facing = facing, pe(), ue(), y("Facing: " + facing + " — place " + l.piece + " on a cell.")
        });
        menu.append(btn);
    }
    e.value = l.facing
}

function he() {
    const e = s("lockRow");
    if (!e) return;
    e.innerHTML = "";
    const locks = k.locks || [];
    // Catalog layer locks are stripped in D(); only explicit lock ops remain.
    if (!locks.length) return;
    const all = document.createElement("button");
    all.type = "button", all.className = "primary", all.textContent = "Unlock all", all.addEventListener("click", () => {
        const ops = locks.map(t => ({
            verb: "unlock",
            target: t
        }));
        L(ops) && x("Unlocked everything on this level.")
    }), e.append(all);
    for (const t of locks) {
        const btn = document.createElement("button");
        btn.type = "button", btn.textContent = "Unlock " + t, btn.addEventListener("click", () => {
            L([{
                verb: "unlock",
                target: t
            }]) && x("Unlocked " + t + ".")
        }), e.append(btn)
    }
}

function Fe() {
    const e = s("ops");
    e.innerHTML = "";
    const t = X();
    for (const l of t) {
        const t = document.createElement("li");
        t.textContent = ce(l), e.append(t)
    }
    s("script").value = t.length ? Te(l.levelName, t) : "(no edits yet)", s("undoBtn").toggleAttribute("disabled", !t.length), s("clearBtn").toggleAttribute("disabled", !t.length), s("copyBtn").toggleAttribute("disabled", !t.length), s("copyLevelBtn").toggleAttribute("disabled", !1)
}

function T() {
    for (const [e, t] of [
            ["mSelect", "select"],
            ["mPlace", "place"],
            ["mErase", "erase"]
        ]) s(e).classList.toggle("on", l.mode === t);
    document.body.classList.toggle("placing", "place" === l.mode);
    const chip = document.getElementById("dockPieceBtn");
    if (chip) {
        chip.textContent = l.piece ? pieceLabel(l.piece) : "Pick piece";
        chip.classList.toggle("on", "place" === l.mode && !!l.piece)
    }
    const placeBtn = document.getElementById("placeBtn");
    if (placeBtn) placeBtn.hidden = !("place" === l.mode && l.sel);
    if ("place" === l.mode) requestAnimationFrame(() => {
        for (const id of ["pieceFolderRow", "pieceSetRow", "pieceSubRow", "palette"]) {
            scrollRowToOn(document.getElementById(id), "palette" === id)
        }
    })
}

function viewButtons() {
    const e = s("viewLayerRow");
    e.innerHTML = "";
    for (const t of ["all", ...g.layers]) {
        const n = document.createElement("button");
        n.type = "button";
        const r = "all" !== t && R(t);
        n.textContent = r ? layerLabel(t) + " locked" : layerLabel(t), l.view === t && (n.className = "on"), n.addEventListener("click", () => {
            l.view = t, "all" !== t && (l.pieceFolder = t, "floor" === t || "wall" === t ? l.pieceSet = "wood" : l.pieceSet = "all", "object" !== t && (l.pieceSub = "all")), viewButtons(), refreshPieceFilters(), ue(), V(), Ie(), ze(), y("all" === t ? "Showing every layer." : "Showing the " + layerLabel(t) + " layer — palette filtered.")
        }), e.append(n)
    }
}

function P() {
    const e = se();
    e && y(e, "bad"), z(), viewButtons(), refreshPieceFilters(), ue(), V(), Ie(), Fe(), he(), G(), ze(), refreshMultiBanner(), refreshZoomLabel()
}

function x(e) {
    P(), y(e, "ok")
}

function Z(e, t, l, n) {
    const r = {
        verb: "put",
        piece: e,
        x: t,
        y: l
    };
    n.facing && (r.facing = n.facing), n.id && (r.id = n.id);
    const o = g.pieces[e]?.layer;
    return n.layer && n.layer !== o && (r.layer = n.layer), r
}

function me(e, t) {
    if (!l.piece) return void y("Pick a piece first.", "bad");
    const n = {
        facing: l.facing,
        layer: l.layer
    };
    // Tap-to-place always creates a new object. Without a fresh id, put merges
    // into an existing same-piece/same-facing object (e.g. a new chair becomes
    // another cell of chair_left_w). Floor still joins the floor fill/object.
    if ("floor" !== l.piece) {
        const r = U(D(), g, X());
        n.id = Ne(r.level || D(), l.piece)
    }
    L([Z(l.piece, e, t, n)]) && x("Placed " + l.piece + " on " + layerLabel(l.layer) + " at [" + e + ", " + t + "]")
}

function ge(e, t, n) {
    if (l.move) {
        const n = l.move,
            r = Z(n.piece, e, t, {
                facing: n.facing,
                id: n.id,
                layer: n.layer
            });
        return void(L([{
            verb: "erase",
            x: n.x,
            y: n.y,
            layer: n.layer
        }, r]) && (l.move = null, s("moveBanner").hidden = !0, l.sel = [e, t], x("Moved " + n.id + " to [" + e + ", " + t + "]")))
    }
    if (l.groupMovePick && l.selection.length) {
        const n = selectionPivot();
        return l.groupMovePick = !1, refreshMultiBanner(), n ? (l.sel = [e, t], void commitSelectionMove(e - n.x, t - n.y)) : void 0
    }
    const r = !!(n && (n.shiftKey || n.metaKey || n.ctrlKey || l.multiMode));
    if ("select" === l.mode && r) return void toggleSelectionAt(e, t);
    "select" === l.mode && l.selection.length && !r && clearSelection();
    if (l.sel = [e, t], "place" === l.mode) {
        me(e, t);
        const panel = s("layerPanel");
        if (panel && !panel.hidden) panel.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
        });
        return;
    }
    if ("erase" === l.mode) {
        const n = {
            verb: "erase",
            x: e,
            y: t
        };
        return l.view && "all" !== l.view && (n.layer = l.view), void(L([n]) && x("Erased " + (n.layer ? layerLabel(n.layer) : "unlocked objects") + " at [" + e + ", " + t + "]" + ("floor" === n.layer ? "." : ". The floor stays.")))
    }
    const o = shownAt(e, t).filter(e => "floor" !== e.piece),
        a = [...new Set(o.map(e => e.id))];
    P(), y(a.length ? "Selected " + a.join(", ") + "." : "Selected [" + e + ", " + t + "].");
    const selTitle = s("cellTitle");
    if (selTitle && s("selectionPanel") && !s("selectionPanel").hidden) selTitle.scrollIntoView({
        block: "nearest",
        behavior: "smooth"
    })
}

async function Je(e) {
    l.levelName = e, l.groups = ae(e), l.sel = null, l.move = null, clearSelection(), s("moveBanner").hidden = !0, refreshLevelOptions(), s("levelSel").value = e;
    await Ue();
    K(), q(), P()
}
async function ye(e, t) {
    try {
        await navigator.clipboard.writeText(e), y(t, "ok")
    } catch {
        const l = s("script");
        l.value = e, l.removeAttribute("readonly"), l.select(), document.execCommand("copy"), l.setAttribute("readonly", ""), y(t, "ok")
    }
}
{
    const viewport = s("viewport");
    let drag = null,
        spacePan = !1,
        pinch = null;
    const wantsPan = e => l.panMode || spacePan || e.altKey || 1 === e.button || 4 === e.buttons;
    const wantsMulti = e => "select" === l.mode && (l.multiMode || e && (e.shiftKey || e.metaKey || e.ctrlKey));
    const cellAtClient = (e, t) => {
        const n = clientToWorld(e, t);
        if (!n) return null;
        const [r, o] = worldToCell(n.x, n.y),
            a = I();
        return r < a.min || r > a.max || o < a.min || o > a.max ? null : [r, o]
    };
    const selectAtClient = (e, t, n) => {
        const r = cellAtClient(e, t);
        r && ge(r[0], r[1], n)
    };
    const cellDeltaFromPointer = (e, t) => {
        const n = clientToWorld(e.x, e.y),
            r = clientToWorld(t.x, t.y);
        if (!n || !r) return [0, 0];
        const [o, a] = worldToCell(n.x, n.y),
            [c, i] = worldToCell(r.x, r.y);
        return [c - o, i - a]
    };
    const onPointerDown = e => {
        if ("touch" === e.pointerType && pinch) return;
        if (0 !== e.button && 1 !== e.button) return;
        const t = "touch" === e.pointerType,
            n = clientToWorld(e.clientX, e.clientY),
            r = cellAtClient(e.clientX, e.clientY),
            o = wantsPan(e),
            additive = !!(e.shiftKey || e.metaKey || e.ctrlKey);
        let a = "pan";
        if (!o && (l.move || l.groupMovePick)) a = "destTap";
        else if (!o && "select" === l.mode) {
            if (l.selection.length && ((r && cellInSelection(r[0], r[1])) || (l.multiMode && !additive))) a = "moveSel";
            else if (wantsMulti(e)) a = "marquee";
            else a = t ? "tap" : "pan";
        } else a = o ? "pan" : t ? "tap" : "pan";
        drag = {
            pointerId: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            sl: viewport.scrollLeft,
            st: viewport.scrollTop,
            moved: !1,
            pan: "pan" === a && !t,
            touch: t,
            kind: a,
            world0: n,
            additive
        };
        if ("marquee" === a || "moveSel" === a || "destTap" === a || drag.pan) {
            try {
                viewport.setPointerCapture(e.pointerId)
            } catch (c) {}
            e.preventDefault()
        }
        drag.pan && viewport.classList.add("panning"), "moveSel" === a && (l.dragMove = {
            dx: 0,
            dy: 0
        }, refreshZoomLabel(), z()), "marquee" === a && n && (l.marquee = {
            x0: n.x,
            y0: n.y,
            x1: n.x,
            y1: n.y
        }, z())
    };
    const onPointerMove = e => {
        if (!drag || e.pointerId !== drag.pointerId) return;
        const t = e.clientX - drag.x,
            n = e.clientY - drag.y;
        if (!drag.moved && Math.hypot(t, n) >= PAN_SLOP && (drag.moved = !0), "marquee" === drag.kind) {
            const t = clientToWorld(e.clientX, e.clientY);
            return t && l.marquee && (l.marquee.x1 = t.x, l.marquee.y1 = t.y, z()), void e.preventDefault()
        }
        if ("moveSel" === drag.kind) {
            const [t, n] = cellDeltaFromPointer({
                x: drag.x,
                y: drag.y
            }, {
                x: e.clientX,
                y: e.clientY
            });
            return (!l.dragMove || l.dragMove.dx !== t || l.dragMove.dy !== n) && (l.dragMove = {
                dx: t,
                dy: n
            }, z(), V()), void e.preventDefault()
        }
        if ("destTap" === drag.kind) return void e.preventDefault();
        if (drag.touch && "pan" !== drag.kind) return;
        drag.moved && !drag.pan && "pan" === drag.kind && (drag.pan = !0, drag.x = e.clientX, drag.y = e.clientY, drag.sl = viewport.scrollLeft, drag.st = viewport.scrollTop, viewport.classList.add("panning")), drag.moved && !drag.pan && "tap" === drag.kind && (drag.kind = "pan", drag.pan = !0, drag.x = e.clientX, drag.y = e.clientY, drag.sl = viewport.scrollLeft, drag.st = viewport.scrollTop, viewport.classList.add("panning")), drag.pan && drag.moved && (viewport.scrollLeft = drag.sl - (e.clientX - drag.x), viewport.scrollTop = drag.st - (e.clientY - drag.y), e.preventDefault())
    };
    const onPointerUp = e => {
        if (!drag || e.pointerId !== drag.pointerId) return;
        const t = drag.kind,
            n = !drag.moved,
            r = drag.additive || l.multiMode;
        if (viewport.classList.remove("panning"), (() => {
                try {
                    viewport.releasePointerCapture(e.pointerId)
                } catch (n) {}
            })(), "marquee" === t) {
            const t = l.marquee;
            return l.marquee = null, drag.moved && t ? selectInWorldRect(t.x0, t.y0, t.x1, t.y1, drag.additive) : n ? selectAtClient(e.clientX, e.clientY, {
                shiftKey: r
            }) : z(), void(drag = null)
        }
        if ("moveSel" === t) {
            const t = l.dragMove || {
                dx: 0,
                dy: 0
            };
            return l.dragMove = null, refreshZoomLabel(), drag.moved && (t.dx || t.dy) ? commitSelectionMove(t.dx, t.dy) : n ? selectAtClient(e.clientX, e.clientY, {
                shiftKey: r
            }) : (z(), V()), void(drag = null)
        }
        if ("destTap" === t) return cellAtClient(e.clientX, e.clientY) || !drag.world0 ? selectAtClient(e.clientX, e.clientY, e) : selectAtClient(drag.x, drag.y, e), void(drag = null);
        drag = null, n && (0 === e.button || "touch" === e.pointerType) && selectAtClient(e.clientX, e.clientY, e)
    };
    viewport.addEventListener("pointerdown", onPointerDown), viewport.addEventListener("pointermove", onPointerMove), viewport.addEventListener("pointerup", onPointerUp), viewport.addEventListener("pointercancel", onPointerUp), viewport.addEventListener("lostpointercapture", () => {
        drag = null, viewport.classList.remove("panning"), (l.marquee || l.dragMove) && (l.marquee = null, l.dragMove = null, refreshZoomLabel(), z())
    }), viewport.addEventListener("wheel", e => {
        e.preventDefault();
        const t = Math.min(2, Math.max(.5, Math.exp(-e.deltaY * .0018)));
        zoomBy(t, {
            clientX: e.clientX,
            clientY: e.clientY
        })
    }, {
        passive: !1
    }), viewport.addEventListener("touchstart", e => {
        if (2 === e.touches.length) {
            const t = e.touches[0],
                n = e.touches[1];
            pinch = {
                dist: Math.hypot(t.clientX - n.clientX, t.clientY - n.clientY),
                zoom: numericZoom(),
                cx: (t.clientX + n.clientX) / 2,
                cy: (t.clientY + n.clientY) / 2
            }, drag = null, e.preventDefault()
        }
    }, {
        passive: !1
    }), viewport.addEventListener("touchmove", e => {
        if (!pinch || 2 !== e.touches.length) return;
        const t = e.touches[0],
            n = e.touches[1],
            r = Math.hypot(t.clientX - n.clientX, t.clientY - n.clientY);
        if (pinch.dist < 1) return;
        setZoom(pinch.zoom * (r / pinch.dist), {
            clientX: (t.clientX + n.clientX) / 2,
            clientY: (t.clientY + n.clientY) / 2
        }), e.preventDefault()
    }, {
        passive: !1
    }), viewport.addEventListener("touchend", e => {
        e.touches.length < 2 && (pinch = null)
    }), viewport.addEventListener("touchcancel", () => {
        pinch = null
    }), window.addEventListener("keydown", e => {
        const t = (e.target || {}).tagName || "";
        "Space" === e.code && !e.repeat && !/^(INPUT|TEXTAREA|SELECT)$/.test(t) && (spacePan = !0, viewport.classList.add("pan-mode"), e.preventDefault()), ("+" === e.key || "=" === e.key) && !/^(INPUT|TEXTAREA)$/.test(t) && zoomBy(ZOOM_STEP), "-" === e.key && !/^(INPUT|TEXTAREA)$/.test(t) && zoomBy(1 / ZOOM_STEP), "0" === e.key && !/^(INPUT|TEXTAREA)$/.test(t) && setZoom("fit"), "Escape" === e.key && !/^(INPUT|TEXTAREA)$/.test(t) && (l.selection.length || l.marquee || l.dragMove ? (clearSelection(), y("Selection cleared."), e.preventDefault()) : l.move && He())
    }), window.addEventListener("keyup", e => {
        "Space" === e.code && (spacePan = !1, l.panMode || viewport.classList.remove("pan-mode"))
    })
}
if (s("levelSel").addEventListener("change", e => {
        Je(e.target.value).then(() => y("Loaded " + l.levelName))
    }), s("gridBtn").addEventListener("click", () => {
        l.grid = !l.grid, s("gridBtn").classList.toggle("on", l.grid), z()
    }), s("zoomInBtn").addEventListener("click", () => zoomBy(ZOOM_STEP)), s("zoomOutBtn").addEventListener("click", () => zoomBy(1 / ZOOM_STEP)), s("zoomFitBtn").addEventListener("click", () => setZoom("fit")), s("panBtn").addEventListener("click", () => {
        l.panMode = !l.panMode, l.panMode && (l.multiMode = !1), refreshZoomLabel(), y(l.panMode ? "Pan mode: drag the picture to move the camera." : "Pan off: drag still pans after a short slide; tap selects.")
    }), s("multiBtn").addEventListener("pointerdown", e => {
        // Avoid focus — mobile browsers scroll to keep the focused Multi button in view.
        e.preventDefault()
    }), s("multiBtn").addEventListener("click", e => {
        const vp = s("viewport"),
            sl = vp ? vp.scrollLeft : 0,
            st = vp ? vp.scrollTop : 0,
            wx = window.scrollX || 0,
            wy = window.scrollY || 0;
        l.multiMode = !l.multiMode, l.multiMode && (l.panMode = !1, l.mode = "select", T()), refreshZoomLabel(), y(l.multiMode ? "Multi on: tap objects one by one (topmost first), or drag a box. Then drag or Move…." : "Multi off.");
        e.currentTarget && e.currentTarget.blur && e.currentTarget.blur();
        vp && (vp.scrollLeft = sl, vp.scrollTop = st);
        window.scrollTo(wx, wy)
    }), s("multiClear").addEventListener("click", () => {
        clearSelection(), y("Selection cleared.")
    }), s("multiEraseBtn").addEventListener("click", () => {
        eraseSelection()
    }), s("multiPlaceBtn").addEventListener("click", () => {
        placeOnEmptySelection()
    }), s("multiMoveBtn").addEventListener("click", () => {
        l.selection.length && (l.groupMovePick = !0, l.multiMode = !0, l.panMode = !1, l.mode = "select", T(), refreshZoomLabel(), refreshMultiBanner(), y("Tap the destination cell. The selection moves so the highlighted cell lands there."))
    }), s("pieceFindBtn").addEventListener("click", () => {
        const input = s("pieceSearch"),
            btn = s("pieceFindBtn");
        if (input.hidden) {
            input.hidden = !1, btn.setAttribute("aria-expanded", "true"), input.focus();
            return
        }
        l.pieceQuery = "", input.value = "", input.hidden = !0, btn.setAttribute("aria-expanded", "false"), ue()
    }), s("pieceSearch").addEventListener("input", e => {
        l.pieceQuery = e.target.value.trim(), ue()
    }), s("dockPieceBtn").addEventListener("click", () => {
        l.mode = "place", T(), y(l.piece ? "Tap a cell to place " + pieceLabel(l.piece) + ". Swipe the bar to change it." : "Swipe a piece, then tap a cell.")
    }), s("mSelect").addEventListener("click", () => {
        l.mode = "select", T()
    }), s("mPlace").addEventListener("click", () => {
        if (hasEmptySelection() && l.piece) return void placeOnEmptySelection();
        l.mode = "place", hasEmptySelection() ? (l.selection = emptySelection(), refreshMultiBanner(), refreshZoomLabel()) : clearSelection(), T(), y(l.piece ? hasEmptySelection() ? "Tap Place on cells, or tap another empty cell." : "Tap a cell to place " + l.piece : "Swipe a piece in the bar, then tap a cell.")
    }), s("mErase").addEventListener("click", () => {
        if (objectSelection().length) return eraseSelection(), l.mode = "select", void T();
        l.mode = "erase", clearSelection(), T(), y("floor" === l.view ? "Tap a cell to erase a floor tile. The floor layer has to be unlocked." : l.view && "all" !== l.view ? "Tap a cell to erase the " + layerLabel(l.view) + " layer. The floor stays." : "Tap a cell to erase its unlocked objects. The floor stays locked.")
    }), s("placeBtn").addEventListener("click", () => {
        hasEmptySelection() ? placeOnEmptySelection() : l.sel ? me(l.sel[0], l.sel[1]) : y("Select a cell first.", "bad")
    }), s("facingSel").addEventListener("change", e => {
        l.facing = e.target.value, pe(), ue()
    }), s("layerSel").addEventListener("change", e => {
        l.layer = e.target.value, W();
        const t = R(l.layer);
        y("Layer: " + l.layer + (t ? " (locked)" : ""), t ? "bad" : void 0)
    }), s("moveCancel").addEventListener("click", He), s("undoBtn").addEventListener("click", () => {
        l.groups.pop(), O(), x("Undid last edit")
    }),     s("clearBtn").addEventListener("click", () => {
        l.groups = [], O(), x("Cleared all edits")
    }), s("keepSceneBtn").addEventListener("click", () => {
        keepScene()
    }), s("resetCatalogBtn").addEventListener("click", () => {
        if (SP.hasPinnedBase(localStorage, l.levelName) || l.groups.length) {
            if (!confirm("Drop the saved scene and edits for " + l.levelName + " and reload the published catalog?")) return;
        }
        resetSceneToCatalog()
    }), s("copyBtn").addEventListener("click", () => {
        ye(s("script").value, "Copied. Paste it into the chat.")
    }), s("copyLevelBtn").addEventListener("click", () => {
        ye(JSON.stringify(k, null, 2) + "\n", "Copied the current level JSON.")
    }), navigator.share) {
    const e = s("shareBtn");
    e.hidden = !1, e.addEventListener("click", () => {
        navigator.share({
            title: "Level edits",
            text: s("script").value
        }).catch(() => {})
    })
}

function Ue() {
    // Boot / level switch: only the current scene (+ small core). Huge paired
    // sheets (wall_pa / wall_stone_comfy / wall_paired ≈ 41 MiB decoded each)
    // stay out until a level or palette thumb asks for them.
    const keys = atlasKeysForLevel(currentLevelForArt());
    const list = [...keys].filter(key => F[key]);
    return Promise.all(list.map(ensureAtlas)).then(() => {
        const failed = list.filter(key => !Y[key]);
        if (!list.some(key => Y[key])) throw new Error(failed[0] || "core");
        return failed
    })
}
s("applyBtn").addEventListener("click", () => {
    const e = Ae(s("importBox").value);
    if (e.errors.length) return void y(e.errors[0], "bad");
    const t = e.levelName || l.levelName;
    if (!E.levels[t]) return void y("Unknown level " + t, "bad");
    const n = U(E.levels[t], g, e.ops);
    if (n.error) return void y("edit " + (n.failedAt + 1) + ": " + n.error, "bad");
    const r = J(n.level, g);
    r.length ? y(r[0], "bad") : (l.levelName = t, l.groups = [e.ops], l.sel = null, l.move = null, s("moveBanner").hidden = !0, s("levelSel").value = t, O(), K(), q(), P(), y("Applied " + e.ops.length + " edit" + (1 === e.ops.length ? "" : "s") + " to " + t + ".", "ok"))
}), document.addEventListener("keydown", e => {
    if (!e.metaKey && !e.ctrlKey || "z" !== e.key.toLowerCase()) return;
    const t = e.target?.tagName;
    "TEXTAREA" === t || "INPUT" === t || l.groups.length && (e.preventDefault(), l.groups.pop(), O(), x("Undid last edit"))
});
try {
    refreshLevelOptions(), l.groups = ae(l.levelName), l.groups.length && SP.pinCatalogIfNeeded(localStorage, l.levelName, catalogBase(l.levelName)), refreshLevelOptions(), s("levelSel").value = l.levelName
} catch (e) {
    console.warn("scene persist boot", e), l.groups = []
}
Ue().then(failed => {
    s("loading").hidden = !0, w.hidden = !1;
    try {
        K()
    } catch (e) {
        console.warn("iso view", e)
    }
    try {
        q()
    } catch (e) {
        console.warn("cells panel", e)
    }
    pe(), G(), ue(), T();
    const e = se();
    P();
    const bootMsg = e || (failed.length ? "Scene loaded; skipped " + failed.join(", ") + " (atlas missing)." : SP.hasPinnedBase(localStorage, l.levelName) ? "Restored your saved scene for " + l.levelName + ". Catalog merges stay out of the way until you Reset to catalog." : "Tap a cell. Place keeps the piece bar next to Erase.");
    y(bootMsg, e || failed.length ? "bad" : void 0), window.__pickerReady = !0
}).catch(e => {
    s("loading").textContent = "Could not load the " + (e instanceof Error ? e.message : "atlas") + " atlas."
});
window.__picker = {
    state: l,
    get view() {
        return v
    },
    commitSelectionMove: commitSelectionMove,
    clientToWorld: clientToWorld,
    worldToCell: worldToCell,
    m2l: N,
    opToLine: ce,
    keepScene: keepScene,
    resetSceneToCatalog: resetSceneToCatalog,
    hasPinnedBase: () => SP.hasPinnedBase(localStorage, l.levelName)
};