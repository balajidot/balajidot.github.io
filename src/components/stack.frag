#version 300 es
precision highp float;
uniform vec2 tilt;
uniform vec2 size;
out vec4 color;

float segment(vec2 p, vec2 a, vec2 b) {
  vec2 s = b-a;
  return length(p-a-s*clamp(dot(p-a,s)/dot(s,s),0.,1.));
}

float symbol(vec2 p) {
  float slash = segment(p,vec2(-.092,-.36),vec2(.092,.36));
  vec2 q=abs(p);
  return min(slash, segment(q,vec2(.32,.227),vec2(.59,0.)))-.065;
}

float gap;
float edge(vec2 p) {
  vec2 a = abs(p)-.77;
  return length(max(a,0.))+min(max(a.x,a.y),0.)-.23;
}

// Three rounded, bevelled glass plates in object space.
float field(vec3 p) {
  float d = abs(p.y-clamp(round(p.y/gap),-1.,1.)*gap);
  vec2 q = vec2(edge(p.xz),d-.107)+.041;
  return min(max(q.x,q.y),0.)+length(max(q,0.))-.041;
}

vec3 normal(vec3 p) {
  vec2 e=vec2(.001,0.);
  return normalize(vec3(field(p+e.xyy)-field(p-e.xyy),
    field(p+e.yxy)-field(p-e.yxy), field(p+e.yyx)-field(p-e.yyx)));
}

float beam(float x, float w) {return exp(-abs(x)/w);}

void main() {
  vec2 uv=(gl_FragCoord.xy-.5*size)/size.y*3.12;
  float elevation=.596+tilt.y*.115;
  float yaw=.616+tilt.x*.22;
  gap=.57+tilt.y*.027;
  vec3 right=vec3(cos(yaw),0.,-sin(yaw));
  vec3 eye=vec3(sin(yaw)*cos(elevation),sin(elevation),cos(yaw)*cos(elevation));
  vec3 up=cross(eye,right);
  vec3 p=right*uv.x+up*uv.y+eye*3.;
  float d;
  for (int i=0;i<62;i++) {
    d=field(p);
    if (d<.0004 || d>5.) break;
    p-=eye*d;
  }
  if (d>.001) { color=vec4(0.); return; }

  vec3 n=normal(p);
  vec3 r=reflect(-eye,n);
  float v=max(dot(n,eye),0.);
  float id=round(p.y/gap);
  float y=p.y-id*gap;
  float x=uv.x;
  float depth=-edge(p.xz);
  float h=dot(p.xz,vec2(.57,.82));
  float top=smoothstep(.05,.95,n.y);
  float middle=1.-abs(id);
  float side=abs(n.x);
  vec3 ice=vec3(.48,.8,1.);
  vec3 blue=vec3(.065,.32,1.);
  vec3 violet=vec3(.37,.20,1.);
  vec3 light=mix(blue,violet,smoothstep(-.1,1.25,x));
  // Softbox reflections travel around the polished corners with the camera.
  float stripe=beam(r.x-.22,.115)+.62*beam(r.x+.93,.13)+.65*beam(r.z-.12,.08);
  float shine=beam(r.y-.16,.12)+.55*beam(r.y-.90,.045)+.36*beam(r.y+.86,.07);
  float strip=beam(x+.91,.17)+beam(x-.87,.26)+.43*beam(x+.16,.14);
  vec3 wall=vec3(.022,.04,.115)+light*(.055+.12*side+.32*strip);
  wall+=light*(.48*stripe+.32*beam(y+.074,.02)+.24*beam(y-.051,.017));
  wall+=ice*(.52*stripe+.11*strip)*smoothstep(-.1,.11,y);
  wall+=middle*(light*.45+ice*(.14+.38*strip+.32*stripe));
  vec3 face=vec3(.018,.029,.073)+light*(.06+.025*h+.09*strip+.20*beam(depth,.28));
  face+=vec3(.09,.14,.24)*smoothstep(.2,1.3,-h-x*.4);
  face+=light*(.44*beam(depth,.09)+.19*beam(depth-.084,.006));
  if (id<.5) {
    face+=light*(.22+.38*beam(depth,.32)) + ice*middle*(.08+.27*beam(depth,.12));
    face+=ice*.34*beam(depth-.054,.009);
  } else {
    vec2 q=mat2(.935,-.355,.355,.935)*vec2(p.x,-p.z);
    float mark=symbol(q);
    face+=blue*.64*beam(mark,.12)+ice*.44*beam(mark,.03);
    face=mix(face,vec3(.94,.985,1.),1.-smoothstep(-.003,.004,mark));
  }
  vec3 c=mix(wall,face,top);
  c*=1.-.47*top;
  if(id>.5) c+=top*face*.47;
  c+=ice*.18*beam(depth-.115,.0025)*top;
  c*=1.-.43*top*smoothstep(.05,.24,depth)*(1.-smoothstep(.56,.9,c.r));
  float rim=beam(abs(y)-.095,.009)+.54*beam(abs(y)-.081,.004);
  c+=light*(rim*.56+.56*shine+.57*pow(1.-v,3.));
  c+=ice*(.30+strip*.53+.29*stripe)*rim;
  c+=vec3(.89,.96,1.)*(shine*(.15+.47*strip)+.7*pow(1.-v,5.));
  c+=ice*beam(depth-.044,.005)*top*(.35+.41*strip);
  color=vec4(c,1.);
}
