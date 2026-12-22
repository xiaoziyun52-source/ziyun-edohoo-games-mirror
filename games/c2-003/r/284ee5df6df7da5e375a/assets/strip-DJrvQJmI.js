const t=`// Fraction of a specular lobe occupied by a luminous strip. Project
// the housing across the sightline first: a long lamp seen end-on
// should become a spot, not a streak. Work in half-angle space so
// GGX's roughness squared has the same units as the source widths.
float stripCoverage(vec3 ray,vec3 centre,vec3 halfAxis,float radius,float rough){
  float k=dot(ray,halfAxis);
  float transverse=max(0.,dot(halfAxis,halfAxis)-k*k);
  float along=(k*dot(centre,ray)-dot(centre,halfAxis))/max(.00001,transverse);
  vec3 hit=centre+halfAxis*clamp(along,-1.,1.);
  float inv=inversesqrt(max(.0001,dot(hit,hit)));
  float miss=.5*(1.-sat(dot(ray,hit)*inv));
  float spread=rough*rough;
  float blur=spread*spread;
  float width=.25*inv*inv*radius*radius;
  float length2=max(width,.25*inv*inv*transverse);
  float crossWidth=blur+width;
  float profile=crossWidth/(crossWidth+miss);
  return profile*profile*sqrt((width/crossWidth)*(length2/(blur+length2)));
}
`;export{t as s};
