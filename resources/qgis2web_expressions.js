// Aggregates

// Color

// Conditionals

// Conversions

// Custom

// Date and Time

// Fields and Values

// Fuzzy Matching

// General

// Geometry
function fnc_azimuth(values, context) {
    return false;
};

function fnc_project(values, context) {
    return false;
};

// Math
function fnc_abs(values, context) {
    return Math.abs(values[0]);
};

function fnc_degrees(values, context) {
    return values[0] * (180/Math.PI);
};

function fnc_radians(values, context) {
    return values[0] * (Math.PI/180);
};

function fnc_sqrt(values, context) {
    return Math.sqrt(values[0]);
};

function fnc_cos(values, context) {
    return Math.cos(values[0]);
};

function fnc_sin(values, context) {
    return Math.sin(values[0]);
};

function fnc_tan(values, context) {
    return Math.tan(values[0]);
};

function fnc_asin(values, context) {
    return Math.asin(values[0]);
};

function fnc_acos(values, context) {
    return Math.acos(values[0]);
};

function fnc_atan(values, context) {
    return Math.atan(values[0]);
};

function fnc_atan2(values, context) {
    return Math.atan2(values[0]);
};

function fnc_exp(values, context) {
    return Math.exp(values[0]);
};

function fnc_ln(values, context) {
    return Math.log(values[0]);
};

function fnc_log10(values, context) {
    return Math.LN10(values[0]);
};

function fnc_log(values, context) {
    return Math.log(values[0]) / Math.log(values[1]);
};

function fnc_round(values, context) {
    return Math.round(values[0]);
};

function fnc_rand(values, context) {
    return Math.floor(Math.random()*(values[1]-values[0]+1)+values[0]);
};

function fnc_randf(values, context) {
    return Math.random()*(values[1]-values[0]+1)+values[0];
};

function fnc_max(values, context) {
    return Math.max.apply(this, values);
};

function fnc_min(values, context) {
    return Math.min.apply(this, values);
};

function fnc_clamp(values, context) {
    return Math.min(Math.max(values[0],values[1]),values[2]);
};

// Operators

// Record

// String

// TimeManager

// Variables



function fnc_scale_linear(values, context) {
    return false;
};

function fnc_scale_exp(values, context) {
    return false;
};

function fnc_floor(values, context) {
    return Math.floor(values[0]);
};

function fnc_ceil(values, context) {
    return Math.ceil(values[0]);
};

function fnc_pi(values, context) {
    return Math.PI;
};

function fnc_to_int(values, context) {
    var intVal = parseInt(values[0],10);
    if ( isNaN(intVal) ) { return false };
    return intVal;
};

function fnc_to_real(values, context) {
    var realVal = parseFloat(values[0]);
    if ( isNaN(realVal) ) { return false };
    return realVal;
};

function fnc_to_string(values, context) {
    return String(values[0]);
};

function fnc_to_datetime(values, context) {
    return false;
};

function fnc_to_date(values, context) {
    return false;
};

function fnc_to_time(values, context) {
    return false;
};

function fnc_to_interval(values, context) {
    return false;
};

function fnc_coalesce(values, context) {
    return false;
};

function fnc_if(values, context) {
    return values[0] ? values[1] : values[2];
}

function fnc_aggregate(values, context) {
    return false;
};

function fnc_relation_aggregate(values, context) {
    return false;
};

function fnc_count(values, context) {
    return false;
};

function fnc_count_distinct(values, context) {
    return false;
};

function fnc_count_missing(values, context) {
    return false;
};

function fnc_minimum(values, context) {
    return false;
};

function fnc_maximum(values, context) {
    return false;
};

function fnc_sum(values, context) {
    return false;
};

function fnc_mean(values, context) {
    return false;
};

function fnc_median(values, context) {
    return false;
};

function fnc_stdev(values, context) {
    return false;
};

function fnc_range(values, context) {
    return false;
};

function fnc_minority(values, context) {
    return false;
};

function fnc_majority(values, context) {
    return false;
};

function fnc_q1(values, context) {
    return false;
};

function fnc_q3(values, context) {
    return false;
};

function fnc_iqr(values, context) {
    return false;
};

function fnc_min_length(values, context) {
    return false;
};

function fnc_max_length(values, context) {
    return false;
};

function fnc_concatenate(values, context) {
    return false;
};

function fnc_regexp_match(values, context) {
    return false;
};

function fnc_now(values, context) {
    return new Date().toISOString();
};

function fnc_age(values, context) {
    return false;
};

function fnc_year(values, context) {
    return false;
};

function fnc_month(values, context) {
    return false;
};

function fnc_week(values, context) {
    return false;
};

function fnc_day(values, context) {
    return false;
};

function fnc_hour(values, context) {
    return false;
};

function fnc_minute(values, context) {
    return false;
};

function fnc_second(values, context) {
    return false;
};

function fnc_day_of_week(values, context) {
    return false;
};

function fnc_lower(values, context) {
    if ( typeof values[0] != "string" ) { return false; } 
    return values[0].toLowerCase();
};

function fnc_upper(values, context) {
    if ( typeof values[0] != "string" ) { return false; } 
    return values[0].toUpperCase();
};

function fnc_title(values, context) {
    if ( typeof values[0] != "string" ) { return false; }
    return values[0].toLowerCase().split(' ').map(function(word) {
    return (word.charAt(0).toUpperCase() + word.slice(1));
  }).join(' ');
};

function fnc_trim(values, context) {
    if ( typeof values[0] != "string" ) { return false; } 
    return String(values[0]).trim();
};

function fnc_levenshtein(values, context) {
    return false;
};

function fnc_longest_common_substring(values, context) {
    return false;
};

function fnc_hamming_distance(values, context) {
    return false;
};

function fnc_soundex(values, context) {
    return false;
};

function fnc_char(values, context) {
    if ( isNaN(values[0]) || !values[0]) { return null; } return String.fromCodePoint(values[0]);
};

function fnc_wordwrap(values, context) {
    return false;
};

function fnc_length(values, context) {
    return false;
};

function fnc_replace(values, context) {
    return false;
};

function fnc_regexp_replace(values, context) {
    if ( !values[0] ) { return null; } return String(values[0]).replace(RegExp(values[1]),values[2]);
};

function fnc_regexp_substr(values, context) {
    if ( !values[0] ) { return null; }
    return String(values[0]).match(RegExp(values[1]))[0];
};

function fnc_substr(values, context) {
    var length = values[2]
    if ( !values[0] || isNaN(values[1])) { return false; }
    return String(values[0]).substr(values[1], length);
};

function fnc_concat(values, context) {
    return values.join(''); 
};

function fnc_strpos(values, context) {
   if (!values[0] || !values[1]) {return null}
   return String(values[0]).indexOf(String(values[1]))+1;
};

function fnc_left(values, context) {
    return String(values[0]).substr(0, values[1]);
};

function fnc_right(values, context) {
     return String(values[0]).substr(0, values[1]);
};

function fnc_rpad(values, context) {
    return String(values[0]).padEnd(values[1], values[2]);
};

function fnc_lpad(values, context) {
    return String(values[0]).padStart(values[1], values[2]);
};

function fnc_format(values, context) {
    return false;
};

function fnc_format_number(values, context) {
    return false;
};

function fnc_format_date(values, context) {
    return false;
};

function fnc_color_rgb(values, context) {
    return false;
};

function fnc_color_rgba(values, context) {
    return false;
};

function fnc_ramp_color(values, context) {
    return false;
};

function fnc_color_hsl(values, context) {
    return false;
};

function fnc_color_hsla(values, context) {
    return false;
};

function fnc_color_hsv(values, context) {
    return false;
};

function fnc_color_hsva(values, context) {
    return false;
};

function fnc_color_cmyk(values, context) {
    return false;
};

function fnc_color_cmyka(values, context) {
    return false;
};

function fnc_color_part(values, context) {
    return false;
};

function fnc_darker(values, context) {
    return false;
};

function fnc_lighter(values, context) {
    return false;
};

function fnc_set_color_part(values, context) {
    return false;
};

function fnc_area(values, context) {
    return false;
};

function fnc_perimeter(values, context) {
    return false;
};

function fnc_x(values, context) {
    return false;
};

function fnc_y(values, context) {
    return false;
};

function fnc_z(values, context) {
    return false;
};

function fnc_m(values, context) {
    return false;
};

function fnc_point_n(values, context) {
    return false;
};

function fnc_start_point(values, context) {
    return false;
};

function fnc_end_point(values, context) {
    return false;
};

function fnc_nodes_to_points(values, context) {
    return false;
};

function fnc_segments_to_lines(values, context) {
    return false;
};

function fnc_make_point(values, context) {
    return false;
};

function fnc_make_point_m(values, context) {
    return false;
};

function fnc_make_line(values, context) {
    return false;
};

function fnc_make_polygon(values, context) {
    return false;
};

function fnc_x_min(values, context) {
    return false;
};

function fnc_x_max(values, context) {
    return false;
};

function fnc_y_min(values, context) {
    return false;
};

function fnc_y_max(values, context) {
    return false;
};

function fnc_geom_from_wkt(values, context) {
    return false;
};

function fnc_geom_from_gml(values, context) {
    return false;
};

function fnc_relate(values, context) {
    return false;
};

function fnc_intersects_bbox(values, context) {
    return false;
};

function fnc_disjoint(values, context) {
    return false;
};

function fnc_intersects(values, context) {
    return false;
};

function fnc_touches(values, context) {
    return false;
};

function fnc_crosses(values, context) {
    return false;
};

function fnc_contains(values, context) {
    return false;
};

function fnc_overlaps(values, context) {
    return false;
};

function fnc_within(values, context) {
    return false;
};

function fnc_translate(values, context) {
    return false;
};

function fnc_buffer(values, context) {
    return false;
};

function fnc_centroid(values, context) {
    return false;
};

function fnc_point_on_surface(values, context) {
    return false;
};

function fnc_reverse(values, context) {
    return false;
};

function fnc_exterior_ring(values, context) {
    return false;
};

function fnc_interior_ring_n(values, context) {
    return false;
};

function fnc_geometry_n(values, context) {
    return false;
};

function fnc_boundary(values, context) {
    return false;
};

function fnc_line_merge(values, context) {
    return false;
};

function fnc_bounds(values, context) {
    return false;
};

function fnc_num_points(values, context) {
    return false;
};

function fnc_num_interior_rings(values, context) {
    return false;
};

function fnc_num_rings(values, context) {
    return false;
};

function fnc_num_geometries(values, context) {
    return false;
};

function fnc_bounds_width(values, context) {
    return false;
};

function fnc_bounds_height(values, context) {
    return false;
};

function fnc_is_closed(values, context) {
    return false;
};

function fnc_convex_hull(values, context) {
    return false;
};

function fnc_difference(values, context) {
    return false;
};

function fnc_distance(values, context) {
    return false;
};

function fnc_intersection(values, context) {
    return false;
};

function fnc_sym_difference(values, context) {
    return false;
};

function fnc_combine(values, context) {
    return false;
};

function fnc_union(values, context) {
    return false;
};

function fnc_geom_to_wkt(values, context) {
    return false;
};

function fnc_geometry(values, context) {
    return false;
};

function fnc_transform(values, context) {
    return false;
};

function fnc_extrude(values, context) {
    return false;
};

function fnc_order_parts(values, context) {
    return false;
};

function fnc_closest_point(values, context) {
    return false;
};

function fnc_shortest_line(values, context) {
    return false;
};

function fnc_line_interpolate_point(values, context) {
    return false;
};

function fnc_line_interpolate_angle(values, context) {
    return false;
};

function fnc_line_locate_point(values, context) {
    return false;
};

function fnc_angle_at_vertex(values, context) {
    return false;
};

function fnc_distance_to_vertex(values, context) {
    return false;
};

function fnc_uuid(values, context) {
    return false;
};

function fnc_get_feature(values, context) {
    return false;
};

function fnc_layer_property(values, context) {
    return false;
};

function fnc_var(values, context) {
    return false;
};

function fnc_eval(values, context) {
    return false;
};

function fnc_attribute(values, context) {
    return false;
};

function fnc__specialcol_(values, context) {
    return false;
};

function fnc_project_color(values, context) {
    return false;
};



function exp_entitiesL_3rule0_eval_expression(context) {
    // ogr_style = 'PEN(c:#000000,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.13g)');
    }
}


function exp_entitiesL_3rule1_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.13g)');
    }
}


function exp_entitiesL_3rule2_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.18g)');
    }
}


function exp_entitiesL_3rule3_eval_expression(context) {
    // ogr_style = 'PEN(c:#260000,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.13g)');
    }
}


function exp_entitiesL_3rule4_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.13g)');
    }
}


function exp_entitiesL_3rule5_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.18g)');
    }
}


function exp_entitiesL_3rule6_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.18g,p:"0.5g 0.5g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.18g,p:"0.5g 0.5g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.18g,p:"0.5g 0.5g")');
    }
}


function exp_entitiesL_3rule7_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.13g)');
    }
}


function exp_entitiesL_3rule8_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.18g)');
    }
}


function exp_entitiesL_3rule9_eval_expression(context) {
    // ogr_style = 'PEN(c:#a5a500,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.13g)');
    }
}


function exp_entitiesL_3rule10_eval_expression(context) {
    // ogr_style = 'PEN(c:#a5a500,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.18g)');
    }
}


function exp_entitiesL_3rule11_eval_expression(context) {
    // ogr_style = 'PEN(c:#bf00ff,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#bf00ff,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#bf00ff,w:0.18g)');
    }
}


function exp_entitiesL_3rule12_eval_expression(context) {
    // ogr_style = 'PEN(c:#bfbfbf,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#bfbfbf,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#bfbfbf,w:0.18g)');
    }
}


function exp_entitiesL_3rule13_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.18g)');
    }
}


function exp_entitiesL_3rule14_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000)');
    }
}


function exp_entitiesL_3rule15_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.13g)');
    }
}


function exp_entitiesL_3rule16_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g)');
    }
}


function exp_entitiesL_3rule17_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.18g,p:"2g 0.5g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g,p:"2g 0.5g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g,p:"2g 0.5g")');
    }
}


function exp_entitiesL_3rule18_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.25g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.25g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.25g)');
    }
}


function exp_entitiesL_3rule19_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.13g)');
    }
}


function exp_entitiesL_3rule20_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.18g)');
    }
}


function exp_entitiesL_5rule0_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.05g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.05g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.05g)');
    }
}


function exp_entitiesL_5rule1_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.13g)');
    }
}


function exp_entitiesL_5rule2_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.13g,p:"0.5g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.13g,p:"0.5g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.13g,p:"0.5g 0.25g")');
    }
}


function exp_entitiesL_5rule3_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.13g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.13g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.13g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule4_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.18g)');
    }
}


function exp_entitiesL_5rule5_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.18g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.18g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.18g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule6_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.2g)');
    }
}


function exp_entitiesL_5rule7_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.4g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.4g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.4g)');
    }
}


function exp_entitiesL_5rule8_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.13g)');
    }
}


function exp_entitiesL_5rule9_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.13g,p:"0.5g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.13g,p:"0.5g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.13g,p:"0.5g 0.25g")');
    }
}


function exp_entitiesL_5rule10_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.13g,p:"0.5g 0.5g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.13g,p:"0.5g 0.5g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.13g,p:"0.5g 0.5g")');
    }
}


function exp_entitiesL_5rule11_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.13g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.13g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.13g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule12_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.18g)');
    }
}


function exp_entitiesL_5rule13_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.18g,p:"0.5g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.18g,p:"0.5g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.18g,p:"0.5g 0.25g")');
    }
}


function exp_entitiesL_5rule14_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.18g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.18g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.18g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule15_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.25g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.25g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.25g)');
    }
}


function exp_entitiesL_5rule16_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.2g)');
    }
}


function exp_entitiesL_5rule17_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.35g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.35g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.35g)');
    }
}


function exp_entitiesL_5rule18_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.3g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.3g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.3g)');
    }
}


function exp_entitiesL_5rule19_eval_expression(context) {
    // ogr_style = 'PEN(c:#545454,w:0.4g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.4g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#545454,w:0.4g)');
    }
}


function exp_entitiesL_5rule20_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00)');
    }
}


function exp_entitiesL_5rule21_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.13g)');
    }
}


function exp_entitiesL_5rule22_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.13g,p:"0.00075g 0.00025g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.13g,p:"0.00075g 0.00025g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.13g,p:"0.00075g 0.00025g")');
    }
}


function exp_entitiesL_5rule23_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.13g,p:"0.5g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.13g,p:"0.5g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.13g,p:"0.5g 0.25g")');
    }
}


function exp_entitiesL_5rule24_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.13g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.13g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.13g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule25_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.18g)');
    }
}


function exp_entitiesL_5rule26_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.18g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.18g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.18g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule27_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.2g)');
    }
}


function exp_entitiesL_5rule28_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.35g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.35g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.35g)');
    }
}


function exp_entitiesL_5rule29_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.3g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.3g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.3g)');
    }
}


function exp_entitiesL_5rule30_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.4g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.4g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.4g)');
    }
}


function exp_entitiesL_5rule31_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f7f7f,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f7f7f,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f7f7f,w:0.13g)');
    }
}


function exp_entitiesL_5rule32_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f7f7f,w:0.13g,p:"0.5g 0.5g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f7f7f,w:0.13g,p:"0.5g 0.5g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f7f7f,w:0.13g,p:"0.5g 0.5g")');
    }
}


function exp_entitiesL_5rule33_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f7f7f,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f7f7f,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f7f7f,w:0.2g)');
    }
}


function exp_entitiesL_5rule34_eval_expression(context) {
    // ogr_style = 'PEN(c:#a5a500)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500)');
    }
}


function exp_entitiesL_5rule35_eval_expression(context) {
    // ogr_style = 'PEN(c:#a5a500,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.13g)');
    }
}


function exp_entitiesL_5rule36_eval_expression(context) {
    // ogr_style = 'PEN(c:#a5a500,w:0.13g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.13g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.13g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule37_eval_expression(context) {
    // ogr_style = 'PEN(c:#a5a500,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.18g)');
    }
}


function exp_entitiesL_5rule38_eval_expression(context) {
    // ogr_style = 'PEN(c:#a5a500,w:0.18g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.18g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.18g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule39_eval_expression(context) {
    // ogr_style = 'PEN(c:#bf00ff,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#bf00ff,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#bf00ff,w:0.13g)');
    }
}


function exp_entitiesL_5rule40_eval_expression(context) {
    // ogr_style = 'PEN(c:#bf00ff,w:0.13g,p:"0.5g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#bf00ff,w:0.13g,p:"0.5g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#bf00ff,w:0.13g,p:"0.5g 0.25g")');
    }
}


function exp_entitiesL_5rule41_eval_expression(context) {
    // ogr_style = 'PEN(c:#bf00ff,w:0.13g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#bf00ff,w:0.13g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#bf00ff,w:0.13g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule42_eval_expression(context) {
    // ogr_style = 'PEN(c:#bf00ff,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#bf00ff,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#bf00ff,w:0.18g)');
    }
}


function exp_entitiesL_5rule43_eval_expression(context) {
    // ogr_style = 'PEN(c:#bf00ff,w:0.18g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#bf00ff,w:0.18g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#bf00ff,w:0.18g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule44_eval_expression(context) {
    // ogr_style = 'PEN(c:#bfbfbf,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#bfbfbf,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#bfbfbf,w:0.13g)');
    }
}


function exp_entitiesL_5rule45_eval_expression(context) {
    // ogr_style = 'PEN(c:#bfbfbf,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#bfbfbf,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#bfbfbf,w:0.2g)');
    }
}


function exp_entitiesL_5rule46_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc)');
    }
}


function exp_entitiesL_5rule47_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,p:"0.03125g 0.00625g 0.00625g 0.00625g 0.00625g 0.00625g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,p:"0.03125g 0.00625g 0.00625g 0.00625g 0.00625g 0.00625g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,p:"0.03125g 0.00625g 0.00625g 0.00625g 0.00625g 0.00625g")');
    }
}


function exp_entitiesL_5rule48_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,p:"11.873565462g 7.9157103079g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,p:"11.873565462g 7.9157103079g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,p:"11.873565462g 7.9157103079g")');
    }
}


function exp_entitiesL_5rule49_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.13g)');
    }
}


function exp_entitiesL_5rule50_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.13g,p:"0.25g 0.125g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.13g,p:"0.25g 0.125g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.13g,p:"0.25g 0.125g")');
    }
}


function exp_entitiesL_5rule51_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.13g,p:"0.25g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.13g,p:"0.25g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.13g,p:"0.25g 0.25g")');
    }
}


function exp_entitiesL_5rule52_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.13g,p:"0.5g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.13g,p:"0.5g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.13g,p:"0.5g 0.25g")');
    }
}


function exp_entitiesL_5rule53_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.18g)');
    }
}


function exp_entitiesL_5rule54_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.18g,p:"0.25g 0.125g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.18g,p:"0.25g 0.125g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.18g,p:"0.25g 0.125g")');
    }
}


function exp_entitiesL_5rule55_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.18g,p:"0.25g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.18g,p:"0.25g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.18g,p:"0.25g 0.25g")');
    }
}


function exp_entitiesL_5rule56_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.18g,p:"0.5g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.18g,p:"0.5g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.18g,p:"0.5g 0.25g")');
    }
}


function exp_entitiesL_5rule57_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.25g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.25g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.25g)');
    }
}


function exp_entitiesL_5rule58_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.35g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.35g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.35g)');
    }
}


function exp_entitiesL_5rule59_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.3g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.3g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.3g)');
    }
}


function exp_entitiesL_5rule60_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.3g,p:"0.25g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.3g,p:"0.25g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.3g,p:"0.25g 0.25g")');
    }
}


function exp_entitiesL_5rule61_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.3g,p:"1g 0.5g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.3g,p:"1g 0.5g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.3g,p:"1g 0.5g")');
    }
}


function exp_entitiesL_5rule62_eval_expression(context) {
    // ogr_style = 'PEN(c:#dcdcdc,w:0.4g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.4g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#dcdcdc,w:0.4g)');
    }
}


function exp_entitiesL_5rule63_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000)');
    }
}


function exp_entitiesL_5rule64_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,p:"0.25g 0.125g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,p:"0.25g 0.125g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,p:"0.25g 0.125g")');
    }
}


function exp_entitiesL_5rule65_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.05g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.05g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.05g)');
    }
}


function exp_entitiesL_5rule66_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.13g)');
    }
}


function exp_entitiesL_5rule67_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.13g,p:"0.25g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.13g,p:"0.25g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.13g,p:"0.25g 0.25g")');
    }
}


function exp_entitiesL_5rule68_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.13g,p:"0.5g 0.125g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.13g,p:"0.5g 0.125g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.13g,p:"0.5g 0.125g")');
    }
}


function exp_entitiesL_5rule69_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.13g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.13g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.13g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule70_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.13g,p:"1g 0.5g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.13g,p:"1g 0.5g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.13g,p:"1g 0.5g")');
    }
}


function exp_entitiesL_5rule71_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.15g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.15g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.15g)');
    }
}


function exp_entitiesL_5rule72_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g)');
    }
}


function exp_entitiesL_5rule73_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.18g,p:"0.25g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g,p:"0.25g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g,p:"0.25g 0.25g")');
    }
}


function exp_entitiesL_5rule74_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.18g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule75_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.18g,p:"250g 250g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g,p:"250g 250g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g,p:"250g 250g")');
    }
}


function exp_entitiesL_5rule76_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.2g)');
    }
}


function exp_entitiesL_5rule77_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.35g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.35g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.35g)');
    }
}


function exp_entitiesL_5rule78_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.3g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.3g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.3g)');
    }
}


function exp_entitiesL_5rule79_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00)');
    }
}


function exp_entitiesL_5rule80_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.13g)');
    }
}


function exp_entitiesL_5rule81_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.13g,p:"0.25g 0.125g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.13g,p:"0.25g 0.125g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.13g,p:"0.25g 0.125g")');
    }
}


function exp_entitiesL_5rule82_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.13g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.13g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.13g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule83_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.18g)');
    }
}


function exp_entitiesL_5rule84_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.18g,p:"0.25g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.18g,p:"0.25g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.18g,p:"0.25g 0.25g")');
    }
}


function exp_entitiesL_5rule85_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.18g,p:"1g 0.25g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.18g,p:"1g 0.25g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.18g,p:"1g 0.25g")');
    }
}


function exp_entitiesL_5rule86_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.2g)');
    }
}


function exp_entitiesL_5rule87_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.3g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.3g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.3g)');
    }
}


function exp_entitiesL_7rule0_eval_expression(context) {
    // ogr_style = 'PEN(c:#000000)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#000000)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#000000)');
    }
}


function exp_entitiesL_7rule1_eval_expression(context) {
    // ogr_style = 'PEN(c:#000000,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.13g)');
    }
}


function exp_entitiesL_7rule2_eval_expression(context) {
    // ogr_style = 'PEN(c:#000000,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.18g)');
    }
}


function exp_entitiesL_7rule3_eval_expression(context) {
    // ogr_style = 'PEN(c:#000000,w:0.25g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.25g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.25g)');
    }
}


function exp_entitiesL_7rule4_eval_expression(context) {
    // ogr_style = 'PEN(c:#000000,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.2g)');
    }
}


function exp_entitiesL_7rule5_eval_expression(context) {
    // ogr_style = 'PEN(c:#000000,w:0.3g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.3g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.3g)');
    }
}


function exp_entitiesL_7rule6_eval_expression(context) {
    // ogr_style = 'PEN(c:#00000000)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#00000000)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#00000000)');
    }
}


function exp_entitiesL_7rule7_eval_expression(context) {
    // ogr_style = 'PEN(c:#00000000,w:0.05g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#00000000,w:0.05g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#00000000,w:0.05g)');
    }
}


function exp_entitiesL_7rule8_eval_expression(context) {
    // ogr_style = 'PEN(c:#00000000,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#00000000,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#00000000,w:0.13g)');
    }
}


function exp_entitiesL_7rule9_eval_expression(context) {
    // ogr_style = 'PEN(c:#00000000,w:0.15g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#00000000,w:0.15g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#00000000,w:0.15g)');
    }
}


function exp_entitiesL_7rule10_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.18g)');
    }
}


function exp_entitiesL_7rule11_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.25g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.25g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.25g)');
    }
}


function exp_entitiesL_7rule12_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.2g)');
    }
}


function exp_entitiesL_7rule13_eval_expression(context) {
    // ogr_style = 'PEN(c:#003fff)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#003fff)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#003fff)');
    }
}


function exp_entitiesL_7rule14_eval_expression(context) {
    // ogr_style = 'PEN(c:#00ffff,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#00ffff,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#00ffff,w:0.18g)');
    }
}


function exp_entitiesL_7rule15_eval_expression(context) {
    // ogr_style = 'PEN(c:#260000,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.18g)');
    }
}


function exp_entitiesL_7rule16_eval_expression(context) {
    // ogr_style = 'PEN(c:#260000,w:0.18g,p:"1.5g 0.5g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.18g,p:"1.5g 0.5g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.18g,p:"1.5g 0.5g")');
    }
}


function exp_entitiesL_7rule17_eval_expression(context) {
    // ogr_style = 'PEN(c:#260000,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.2g)');
    }
}


function exp_entitiesL_7rule18_eval_expression(context) {
    // ogr_style = 'PEN(c:#260000,w:0.35g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.35g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.35g)');
    }
}


function exp_entitiesL_7rule19_eval_expression(context) {
    // ogr_style = 'PEN(c:#26000000)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#26000000)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#26000000)');
    }
}


function exp_entitiesL_7rule20_eval_expression(context) {
    // ogr_style = 'PEN(c:#26000000,w:0.15g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#26000000,w:0.15g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#26000000,w:0.15g)');
    }
}


function exp_entitiesL_7rule21_eval_expression(context) {
    // ogr_style = 'PEN(c:#26000000,w:0.35g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#26000000,w:0.35g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#26000000,w:0.35g)');
    }
}


function exp_entitiesL_7rule22_eval_expression(context) {
    // ogr_style = 'PEN(c:#4c2600)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600)');
    }
}


function exp_entitiesL_7rule23_eval_expression(context) {
    // ogr_style = 'PEN(c:#4c2600,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600,w:0.18g)');
    }
}


function exp_entitiesL_7rule24_eval_expression(context) {
    // ogr_style = 'PEN(c:#4c2600,w:0.25g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600,w:0.25g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600,w:0.25g)');
    }
}


function exp_entitiesL_7rule25_eval_expression(context) {
    // ogr_style = 'PEN(c:#4c2600,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600,w:0.2g)');
    }
}


function exp_entitiesL_7rule26_eval_expression(context) {
    // ogr_style = 'PEN(c:#4c2600,w:0.3g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600,w:0.3g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600,w:0.3g)');
    }
}


function exp_entitiesL_7rule27_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00,w:0.18g)');
    }
}


function exp_entitiesL_7rule28_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f7f7f,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f7f7f,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f7f7f,w:0.13g)');
    }
}


function exp_entitiesL_7rule29_eval_expression(context) {
    // ogr_style = 'PEN(c:#989898)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#989898)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#989898)');
    }
}


function exp_entitiesL_7rule30_eval_expression(context) {
    // ogr_style = 'PEN(c:#989898,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#989898,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#989898,w:0.18g)');
    }
}


function exp_entitiesL_7rule31_eval_expression(context) {
    // ogr_style = 'PEN(c:#a500a5,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a500a5,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a500a5,w:0.18g)');
    }
}


function exp_entitiesL_7rule32_eval_expression(context) {
    // ogr_style = 'PEN(c:#a500a5,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a500a5,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a500a5,w:0.2g)');
    }
}


function exp_entitiesL_7rule33_eval_expression(context) {
    // ogr_style = 'PEN(c:#a5a500,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.18g)');
    }
}


function exp_entitiesL_7rule34_eval_expression(context) {
    // ogr_style = 'PEN(c:#a5a500,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.2g)');
    }
}


function exp_entitiesL_7rule35_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000)');
    }
}


function exp_entitiesL_7rule36_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g)');
    }
}


function exp_entitiesL_7rule37_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.18g,p:"1.5g 0.5g")'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g,p:"1.5g 0.5g")');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g,p:"1.5g 0.5g")');
    }
}


function exp_entitiesL_7rule38_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.2g)');
    }
}


function exp_entitiesL_7rule39_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.13g)');
    }
}


function exp_entitiesL_7rule40_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.18g)');
    }
}


function exp_entitiesL_7rule41_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.2g)');
    }
}


function exp_entitiesL_7rule42_eval_expression(context) {
    // ogr_style = 'PEN(c:#ffff00)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ffff00)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ffff00)');
    }
}


function exp_entitiesL_7rule43_eval_expression(context) {
    // ogr_style = 'PEN(c:#ffff00,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ffff00,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ffff00,w:0.18g)');
    }
}


function exp_entitiesL_7rule44_eval_expression(context) {
    // ogr_style = 'PEN(c:#ffff00,w:0.3g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ffff00,w:0.3g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ffff00,w:0.3g)');
    }
}


function exp_entitiesL_9rule0_eval_expression(context) {
    // ogr_style = 'PEN(c:#000000,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.13g)');
    }
}


function exp_entitiesL_9rule1_eval_expression(context) {
    // ogr_style = 'PEN(c:#000000,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.2g)');
    }
}


function exp_entitiesL_9rule2_eval_expression(context) {
    // ogr_style = 'PEN(c:#000000,w:0.4g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.4g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#000000,w:0.4g)');
    }
}


function exp_entitiesL_9rule3_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff)');
    }
}


function exp_entitiesL_9rule4_eval_expression(context) {
    // ogr_style = 'PEN(c:#0000ff,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#0000ff,w:0.18g)');
    }
}


function exp_entitiesL_9rule5_eval_expression(context) {
    // ogr_style = 'PEN(c:#00ff00,w:0.13g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#00ff00,w:0.13g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#00ff00,w:0.13g)');
    }
}


function exp_entitiesL_9rule6_eval_expression(context) {
    // ogr_style = 'PEN(c:#260000)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#260000)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#260000)');
    }
}


function exp_entitiesL_9rule7_eval_expression(context) {
    // ogr_style = 'PEN(c:#260000,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.18g)');
    }
}


function exp_entitiesL_9rule8_eval_expression(context) {
    // ogr_style = 'PEN(c:#260000,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.2g)');
    }
}


function exp_entitiesL_9rule9_eval_expression(context) {
    // ogr_style = 'PEN(c:#260000,w:0.35g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.35g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.35g)');
    }
}


function exp_entitiesL_9rule10_eval_expression(context) {
    // ogr_style = 'PEN(c:#260000,w:0.4g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.4g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#260000,w:0.4g)');
    }
}


function exp_entitiesL_9rule11_eval_expression(context) {
    // ogr_style = 'PEN(c:#4c2600)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600)');
    }
}


function exp_entitiesL_9rule12_eval_expression(context) {
    // ogr_style = 'PEN(c:#4c2600,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600,w:0.18g)');
    }
}


function exp_entitiesL_9rule13_eval_expression(context) {
    // ogr_style = 'PEN(c:#4c2600,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#4c2600,w:0.2g)');
    }
}


function exp_entitiesL_9rule14_eval_expression(context) {
    // ogr_style = 'PEN(c:#7f3f00)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#7f3f00)');
    }
}


function exp_entitiesL_9rule15_eval_expression(context) {
    // ogr_style = 'PEN(c:#a5a500,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.18g)');
    }
}


function exp_entitiesL_9rule16_eval_expression(context) {
    // ogr_style = 'PEN(c:#a5a500,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#a5a500,w:0.2g)');
    }
}


function exp_entitiesL_9rule17_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.18g)');
    }
}


function exp_entitiesL_9rule18_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff0000,w:0.2g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.2g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff0000,w:0.2g)');
    }
}


function exp_entitiesL_9rule19_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00)');
    }
}


function exp_entitiesL_9rule20_eval_expression(context) {
    // ogr_style = 'PEN(c:#ff7f00,w:0.18g)'

    var feature = context.feature;
    
    if (feature.properties) {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.18g)');
    } else {
        return (feature.get('ogr_style')  == 'PEN(c:#ff7f00,w:0.18g)');
    }
}